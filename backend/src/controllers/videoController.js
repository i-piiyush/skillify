const roadmapModel = require("../models/roadmap.model");
const videoModel = require("../models/video.model");
const generateVideo = require("../services/youtube.service");

const videoController = async (req, res) => {
  const roadmapId = req.params.id;
  const user = req.user;

  if (!roadmapId) {
    return res.status(400).json({
      message: "invalid roadmap id",
    });
  }

  const existingVideos = await videoModel.find({
    roadmapId: roadmapId,
  });

  if (existingVideos.length > 0) {
    return res.status(200).json({
      message: "videos found",
      videos: existingVideos[0].videos,
    });
  }
  try {
    const roadmap = await roadmapModel.findById(roadmapId);

    if (!roadmap) {
      return res.status(404).json({
        message:
          "no roadmap found please check roadmap id or generate a new roadmap",
      });
    }
    const generatedVideos = await generateVideo(roadmap.topics, user.langauge);

    const videos = await videoModel.create({
      roadmapId: roadmapId,
      userId: user._id,
      videos: generatedVideos,
    });

    res.status(201).json({
      message: "new video generated",
      user: user._id,
      generatedVideos,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "server error",
    });
  }
};

const regenerateVideos = async (req, res) => {
  const roadmapId = req.params.id;
  const user = req.user; 
  const language = user.langauge

  
  

  if (!roadmapId) {
    return res.status(400).json({ message: "Invalid roadmap id" });
  }

  try {
    // 1️⃣ Find the roadmap
    const roadmap = await roadmapModel.findById(roadmapId);
    if (!roadmap) {
      return res.status(404).json({
        message: "No roadmap found. Please check roadmap id.",
      });
    }

    // 2️⃣ Generate new videos (always regenerates)
    const generatedVideos = await generateVideo(roadmap.topics, language);

    // 3️⃣ Update existing video document or create new if not exists
    const updatedVideos = await videoModel.findOneAndUpdate(
      { roadmapId },
      {
        userId: user._id,
        videos: generatedVideos,
      },
      { upsert: true, new: true } // creates if doesn't exist
    );

    // 4️⃣ Return response
    res.status(201).json({
      message: "Videos regenerated successfully",
      videos: updatedVideos.videos,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  videoController,
  regenerateVideos,
};
