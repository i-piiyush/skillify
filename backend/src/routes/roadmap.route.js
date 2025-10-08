const express = require("express");
const roadmapController = require("../controllers/roadmapController");
const verifyToken = require("../middlewares/auth");

const router = express.Router();

router.get("/",verifyToken,roadmapController );

module.exports = router;
