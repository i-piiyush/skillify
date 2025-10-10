const express = require("express");
const {createRoadmap,getRoadmap} = require("../controllers/roadmapController");
const verifyToken = require("../middlewares/auth");

const router = express.Router();

router.get("/",verifyToken,createRoadmap );
router.get("/fetch",verifyToken,getRoadmap)

module.exports = router;
