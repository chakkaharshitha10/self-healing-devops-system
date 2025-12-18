const express = require("express");
const app = express();

let crashApp = false;

// Home route
app.get("/", (req, res) => {
  if (crashApp) {
    throw new Error("Intentional Crash for Testing");
  }
  res.send("✅ App is running fine!");
});

// Endpoint to crash app
app.get("/crash", (req, res) => {
  crashApp = true;
  res.send("❌ App will crash now");
});

// Health check
app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).send("App Crashed!");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
