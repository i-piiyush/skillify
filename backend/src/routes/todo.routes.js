const express = require("express");

const verifyToken = require("../middlewares/auth");
const { createTodo } = require("../controllers/todoController");

const router = express.Router();

router.post("/:id",verifyToken,createTodo);

module.exports = router;
