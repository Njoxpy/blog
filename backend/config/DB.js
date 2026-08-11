const mongoose = require("mongoose");

const ConnectDb = async () => {
  try {
    // try conecting with a db
    const MONGO_URI = "mongodb://localhost:27017/blog";
    await mongoose.connect(MONGO_URI);
    console.log("connected to DB");
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

module.exports = ConnectDb;
