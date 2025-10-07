const express = require("express");
const roadmapController = require("../controllers/roadmapController");
const router = express.Router();

router.get("/",roadmapController );

module.exports = router;
