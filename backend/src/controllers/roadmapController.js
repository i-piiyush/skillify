const roadmapModel = require("../models/roadmap.model");
const userModel = require("../models/user.model");
const generateRoadmap = require("../services/ai.service");

const roadmapController = async (req, res) => {
  try {
    const user = req.user;

    if (user) {
      const aiResponse = await generateRoadmap(user.domain, user.level);
      res.status(200).json({
        message: aiResponse,
      });
    }

    //not completed yett

    
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
};

module.exports = roadmapController;
