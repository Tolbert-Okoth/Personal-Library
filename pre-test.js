// pre-test.js
"use strict";

require("dotenv").config();
const mongoose = require("mongoose");
const Book = require("./model").Book;

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    console.log("Connected to MongoDB for pre-test setup");

    // Clear books collection
    await Book.deleteMany({});
    console.log("Cleared books collection");

    mongoose.disconnect();
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });
