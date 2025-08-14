"use strict";

const mongoose = require("mongoose"); // ✅ Import mongoose directly

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  comments: [String],
});

const Book = mongoose.model("Book", bookSchema);

module.exports = { Book };

