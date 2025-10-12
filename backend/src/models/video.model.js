const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema({
  roadmapId: {
    type: mongoose.Types.ObjectId,
    ref: "Roadmap",
  },
  userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
  },
  videos:{
    type:Array
  }
});

const videoModel = mongoose.model("Video", videoSchema);

module.exports = videoModel;
