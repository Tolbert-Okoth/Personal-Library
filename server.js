"use strict";

const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const apiRoutes = require("./routes/api.js");
const fccTestingRoutes = require("./routes/fcctesting.js");
const runner = require("./test-runner");
const connectDB = require("./db-connection");
const Book = require("./model").Book;

const app = express();

// Middleware
app.use("/public", express.static(process.cwd() + "/public"));
app.use(cors({ origin: "*" }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.route("/").get((req, res) => {
  res.sendFile(process.cwd() + "/views/index.html");
});

fccTestingRoutes(app);
apiRoutes(app);

// 404
app.use((req, res) => res.status(404).type("text").send("Not Found"));

// Start server after DB connection
const PORT = process.env.PORT || 3000;

connectDB.then(async () => {
  // Clear books collection in test mode
  if (process.env.NODE_ENV === "test") {
    await Book.deleteMany({});
    console.log("🧹 Test DB cleared");
  }

  const listener = app.listen(PORT, () => {
    console.log("Listening on port " + PORT);

    if (process.env.NODE_ENV === "test") {
      console.log("Running Tests...");
      setTimeout(() => {
        try {
          runner.run();
        } catch (e) {
          console.log("Tests are not valid:");
          console.log(e);
        }
      }, 1500);
    }
  });
}).catch((err) => {
  console.error("Failed to connect to MongoDB:", err);
});

module.exports = app;
