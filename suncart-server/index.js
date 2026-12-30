const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./config/db");

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

// Home Route
app.get("/", (req, res) => {
  res.send("Welcome to SunCart Server!");
});

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "SunCart Server is running!",
  });
});

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`SunCart Server running on port ${PORT}`);
  });
};

startServer();