const express = require("express");
const app = express();

const PORT = 3000;

// Normal route
app.get("/", (req, res) => {
  res.send("Self-Healing DevOps App is running 🚀");
});

// Health check route
app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    timestamp: new Date()
  });
});

// Simulate error route
app.get("/crash", (req, res) => {
  process.exit(1); // App will crash
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
