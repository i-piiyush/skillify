const mongoose = require("mongoose");

const roadmapSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true

    },
    userId:{
        type:mongoose.Types.ObjectId,
        ref:"User"
    },
    topics:{
        type:Array
    },
    position:{
        type:Number,
        required:true
    },
    isLocked:{
        type:Boolean,
        default:true
    },
    isCompleted:{
        type:Boolean,
        default:false
    }

},{timestamps:true})

const roadmapModel = mongoose.model("Roadmap",roadmapSchema);

module.exports = roadmapModel