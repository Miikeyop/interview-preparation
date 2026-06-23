const mongoose = require("mongoose");

let connectionPromise;

async function connectDB() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing");
  }

  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI);
  }

  await connectionPromise;
  console.log("MongoDB connected successfully");
  return mongoose.connection;
}

module.exports = connectDB;
