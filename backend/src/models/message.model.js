const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
 
  userId: {
    type: mongoose.Types.ObjectId,
    ref: "User",
  },
  content:{
    type:String
  },
  role:{
    type:String,
    enum:["user","model"],
    default:"user"
  }
},{
    timestamps:true
});

const messageModel = mongoose.model("Messages", messageSchema);

module.exports = messageModel;
