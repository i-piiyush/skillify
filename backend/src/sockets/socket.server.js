const { Server } = require("socket.io");
const cookie = require("cookie");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");
const messageModel = require("../models/message.model");
const { generateAiResponse } = require("../services/ai.service");


const initSocketServer = (httpServer) => {
  const io = new Server(httpServer, {});

  io.use(async (socket, next) => {
    const cookies = cookie.parse(socket.handshake.headers?.cookie || "");

    if (!cookies.token) {
      next(new Error("Unauthorised access"));
    }

    try {
      const decoded = jwt.verify(cookies.token, process.env.JWT_SECRET);
      const user = await userModel.findById(decoded.id);

      socket.user = user;
      next();
    } catch (error) {
      console.log(error);

      next(new Error("invalid token"));
    }
  });

  io.on("connection", (socket) => {
    socket.on("ai-message", async (messagePayload) => {
      const { content } = messagePayload;

      await messageModel.create({
        user: socket.user._id,
        userId: socket.user._id,
        content: content,
        role: "user",
      });

      const chatHistory = (
        await messageModel
          .find({ userId: socket.user._id })
          .sort({ createdAt: -1 })
          .limit(4)
          .lean()
      ).reverse();
      console.log("latest chat history",chatHistory);

       const res = await generateAiResponse(
        chatHistory.map((chat) => {
          return {
            role: chat.role,
            parts: [{ text: chat.content }],
          };
        })
      );

      socket.emit("ai-response", {
        content: res,
      });

      await messageModel.create({
        user: socket.user._id,
        userId: socket.user._id,
        content: res,
        role: "model",
      });
    });
  });
};

module.exports = initSocketServer;
