const express = require("express");
const app = express();
const roadmapRouter = require("./routes/roadmap.route");
const authRouter = require("./routes/auth.routes");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const todoRouter = require("./routes/todo.routes");
const youtubeRouter = require("./routes/video.routes");

app.set("trust proxy", 1);

// Middlewares
const corsOptions = {
  origin: [process.env.CLIENT_URL],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  // allowedHeaders: ["Content-Type", "Authorization"],
};

// this sets CORS on every route, including OPTIONS
app.use(cors(corsOptions));

// then explicitly answer all OPTIONS preflights
// app.options("*", cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use("/api/roadmap", roadmapRouter);
app.use("/api/auth", authRouter);
app.use("/api/todo", todoRouter);
app.use("/api/youtube", youtubeRouter);

app.get("/health-check", (req, res) => {
  res.status(200).send("Server is healthy");
});


module.exports = app;
