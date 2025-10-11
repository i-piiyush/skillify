const roadmapModel = require("../models/roadmap.model");
const todoModel = require("../models/todo.model");
const { generateTodos } = require("../services/ai.service");

const createTodo = async (req, res) => {
  try {
    const roadmapId = req.params.id;
    const user = req.user;

    // ✅ Validate roadmap ID
    const roadmap = await roadmapModel.findById(roadmapId);
    if (!roadmap) {
      return res.status(400).json({ message: "Invalid roadmap ID" });
    }

    // ✅ Check if todo already exists for this user + roadmap
    const existingTodo = await todoModel.findOne({ userId: user._id, roadmapId });
    if (existingTodo) {
      return res.status(200).json({ message: "Todo already exists", todo: existingTodo });
    }

    // ✅ Generate todos using AI service
    const generatedTodo = await generateTodos(roadmap.topics);
    if (!generatedTodo?.tasks) {
      return res.status(400).json({ message: "AI did not return valid tasks" });
    }

    // ✅ Save a single document with all tasks
    const newTodo = await todoModel.create({
      userId: user._id,
      roadmapId,
      tasks: generatedTodo.tasks, // full array of {task, position}
    });

    res.status(201).json({
      message: "Todo created successfully",
      todo: newTodo,
    });
  } catch (error) {
    console.error("Create Todo Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


module.exports = {
    createTodo
    
}