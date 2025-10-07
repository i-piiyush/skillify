const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  level: {
    type: String,
    enum: ["beginner", "intermediate", "expert"],
    
  },
  domain: {
    type: String,
  },
});

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;
