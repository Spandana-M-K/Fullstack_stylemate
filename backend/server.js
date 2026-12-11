
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// Import routes
const wardrobeRoutes = require("./routes/wardroberoutes");
const outfitRoutes = require("./routes/outfitRoutes");
const userRoutes = require("./routes/userRoutes");

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Test route
app.get("/", (req, res) => {
  res.send("StyleMate Backend is Running!");
});

// API routes
app.use("/api/wardrobe", wardrobeRoutes);
app.use("/api/outfits", outfitRoutes);
app.use("/api/users", userRoutes);

// Error handling
app.use((error, req, res, next) => {
  console.error(error.message);

  res.status(error.status || 400).json({
    message: error.message || "Something went wrong",
  });
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error.message);
  });

// Export app for Vercel
module.exports = app;
