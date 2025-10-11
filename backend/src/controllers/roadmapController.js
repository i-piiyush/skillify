const roadmapModel = require("../models/roadmap.model");
const userModel = require("../models/user.model");
const {generateRoadmap} = require("../services/ai.service");

const createRoadmap = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(404).json({
        message: "user not found",
      });
    }

    const aiResponse = await generateRoadmap(user.domain, user.level);
    aiResponse.map(async (elem) => {
      return await roadmapModel.create({
        title: elem.title,
        topics: elem.topics,
        position: elem.position,
        isLocked: elem.position === 1 ? false : true,
        userId: user._id,
      });
    });

    res.status(201).json({
      message: "roadmap created",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
};
const getRoadmap = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(400).json({
        message: "user not authentiated",
      });
    }

    const roadmap = await roadmapModel
      .find({
        userId: user._id,
      })
      .sort({ position: 1 });

    res.status(200).json({
      message: "successfully fetched roadmap",
      roadmap,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
};

module.exports = {
  createRoadmap,
  getRoadmap,
};
