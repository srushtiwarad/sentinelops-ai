import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Load variables from .env into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Allow our React frontend to call this backend
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  })
);

// Allow Express to read JSON data from incoming requests
app.use(express.json());

// Test route to confirm the server is alive
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "SentinelOps AI Backend",
    timestamp: new Date().toISOString(),
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`SentinelOps AI backend running on http://localhost:${PORT}`);
});