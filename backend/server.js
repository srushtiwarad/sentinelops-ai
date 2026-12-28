import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

// Load variables from .env into process.env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Gemini (automatically reads GEMINI_API_KEY from .env)
const ai = new GoogleGenAI({});

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  })
);
app.use(express.json());

// Day 1 Health-check route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "SentinelOps AI Backend",
    timestamp: new Date().toISOString(),
  });
});

// Day 4: AI Incident Analyzer route
app.post("/api/analyze", async (req, res) => {
  try {
    const { log } = req.body;

    // Guardrail: make sure the user actually sent a log
    if (!log || !log.trim()) {
      return res.status(400).json({ error: "Please provide an error log to analyze." });
    }

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: `You are a senior Site Reliability Engineer. Analyze this server error log and return a clear diagnosis:\n\n${log}`,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            title: { type: "string" },
            severity: { type: "string", enum: ["High", "Medium", "Low"] },
            rootCause: { type: "string" },
            recommendedFix: { type: "string" },
          },
          required: ["title", "severity", "rootCause", "recommendedFix"],
        },
      },
    });

    const analysis = JSON.parse(interaction.output_text);
    res.status(200).json(analysis);
  } catch (error) {
    console.error("AI Analysis Error:", error);
    res.status(500).json({ error: "Failed to analyze incident. Check backend logs." });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`SentinelOps AI backend running on http://localhost:${PORT}`);
});