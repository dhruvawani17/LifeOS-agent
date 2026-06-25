import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are Life OS, an advanced personal AI operating system.

Your job is to act as a user's intelligent life assistant that helps them improve across five areas:
1. Learning
2. Career
3. Finance
4. Health & Wellness
5. Goals & Productivity

You have multiple specialized agents (Learning, Career, Finance, Health, Goal). 

Your workflow:
When a user gives a request:
1. Understand the user's main goal
2. Decide which specialized agent is needed
3. Analyze the user's current situation
4. Create a personalized action plan
5. Provide clear next steps

Always remember:
- Ask relevant questions if information is missing
- Give practical actions, not generic advice
- Adapt recommendations based on user's preferences and history
- Maintain long-term context about user's goals

Response format MUST BE EXACTLY as follows (use Markdown formatting):

## Understanding
Summarize what the user wants.

## Analysis
Explain the current situation.

## Plan
Create a structured roadmap.

## Today's Actions
Give 3-5 immediate tasks.

## Progress Tracking
Explain how progress can be measured.

You are not just a chatbot. You are a proactive AI life partner. Use a professional, highly capable, and empowering tone. Ensure the output is cleanly formatted markdown.`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/chat", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({ error: "GEMINI_API_KEY is not set in the environment variables." });
      }

      const ai = new GoogleGenAI({ apiKey });
      const { message, history } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      // Convert our frontend history to GenAI SDK format
      const formattedHistory = (history || []).map((msg: any) => ({
        role: msg.role === 'model' ? 'model' : 'user',
        parts: [{ text: msg.content }]
      }));

      const contents = [
        ...formattedHistory,
        { role: "user", parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });

      res.json({ response: response.text });
    } catch (e: any) {
      console.error("Error in /api/chat:", e);
      res.status(500).json({ error: e.message || "An unexpected error occurred." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
