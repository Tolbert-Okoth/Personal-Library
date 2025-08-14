"use strict";

require("dotenv").config();
const mongoose = require("mongoose");

mongoose.set("strictQuery", true);

const connectDB = mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected successfully");
  })
  .catch((err) => {
    console.error("❌ Mongoose connection error:", err);
  });

module.exports = connectDB;





