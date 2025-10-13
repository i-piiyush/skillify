const express = require("express");
const verifyToken = require("../middlewares/auth");
const {
  videoController,
  regenerateVideos,
} = require("../controllers/videoController");

const router = express.Router();

router.post("/:id", verifyToken, videoController);
router.put("/regenerate/:id", verifyToken, regenerateVideos);

module.exports = router;
