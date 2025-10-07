const mongoose = require("mongoose")

const connectToDB = () => {
  mongoose
    .connect(process.env.MONGO_DB_URI)
    .then(() => {
      console.log("Mongo db connected");
    })
    .catch((err) => {
      console.error("mongo db error: ", err);
    });
};

module.exports = connectToDB