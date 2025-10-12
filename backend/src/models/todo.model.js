const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"User"
    },
     roadmapId:{
        type:mongoose.Types.ObjectId,
        ref:"Roadmap"
    },
   tasks: [
    {
      task: { type: String, required: true },
      position: { type: Number, required: true },
      isCompleted: { type: Boolean, default: false },
    },
  ],

},{timestamps:true})

const todoModel = mongoose.model("Todo",todoSchema);

module.exports = todoModel