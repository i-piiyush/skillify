const generateRoadmap = require("../services/ai.service")

const roadmapController = async (req, res) => {
  try {
    const aiResponse = await generateRoadmap("web development","expert");
    res.status(200).json({
      message: aiResponse,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error",
    });
  }
};

module.exports = roadmapController;
