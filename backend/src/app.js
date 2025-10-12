const express = require("express");
const app = express();
const roadmapRouter = require("./routes/roadmap.route");
const authRouter = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const cors = require("cors")
const todoRouter = require("./routes/todo.routes")
const youtubeRouter = require("./routes/video.routes")

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use("/api/roadmap", roadmapRouter);
app.use("/api/auth", authRouter);
app.use("/api/todo",todoRouter)
app.use("/api/youtube",youtubeRouter)

module.exports = app;
