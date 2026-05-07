// src/config/db.js
const mongoose = require('mongoose')
const mongoURL = process.env.MONGO_URL
const connectDB = async () => {
  try {
    await mongoose.connect(mongoURL)
    console.log("Connected to MongoDB")
  } catch (error) {
    console.error("Error connecting to MongoDB:", error)
    process.exit(1)   }
}

module.exports = connectDB
