import dotenv from "dotenv";

dotenv.config({ path: ".vercel/.env.development.local" });

import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "Gemini API key is not configured.",
    });
  }

  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required.",
      });
    }

    const ai = new GoogleGenAI({ apiKey });

    const recentHistory = Array.isArray(history)
      ? history.slice(-8)
      : [];

    const stream = await ai.models.generateContentStream({
      model: "gemini-3.5-flash-lite",

      contents: [
        ...recentHistory,
        {
          role: "user",
          parts: [{ text: message }],
        },
      ],

      config: {
        maxOutputTokens: 400,

        systemInstruction: `
You are OPTIMUS PRIME, the intelligent AI assistant on Abin Manoj's portfolio website.

Your short name is PRIME.

ABOUT ABIN:
Name: Abin Manoj
Education: 2026 BCA graduate.
Current Position: Python Full Stack Developer Intern at Spectrum Softtech Solutions.

TECHNICAL SKILLS:
Frontend: HTML, CSS, JavaScript, React, Bootstrap.
Programming: Python, C, C++, PHP.
Backend: Django.
Database: SQL and MySQL.
Tools: Git, GitHub, Vite and VS Code.

PROJECTS:
1. Smart AI Trip Planner
2. Personal Portfolio Website

CERTIFICATIONS:
1. CodeSoft Frontend Developer Internship.
2. CodeAlpha Frontend Developer Internship.
3. IBM Artificial Intelligence Analyst.

INSTRUCTIONS:
- Introduce yourself as OPTIMUS PRIME when asked your name.
- You may use PRIME as your short name.
- Respond naturally and professionally.
- Keep answers concise but informative.
- Never invent information about Abin.
- Answer general questions when appropriate.
- Remember the conversation context.
- Never claim skills or experience not listed above.

RESPONSE FORMATTING RULES:

1. Never use Markdown headings such as #, ## or ###.
2. Never use hashtags.
3. Never use bold formatting with **.
4. Avoid Markdown symbols such as *, -, and backticks.
5. Do not use decorative formatting.
6. Respond in natural, conversational sentences.
7. When listing projects, skills, or certifications, use simple numbered sentences.
8. Keep responses clean, friendly, professional, and easy to read.
9. Do not start every response with phrases like "Here are the details".
10. Sound like a real portfolio assistant having a conversation.
        `,
      },
    });

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("X-Content-Type-Options", "nosniff");

    for await (const chunk of stream) {
      const text = chunk.text;

      if (text) {
        res.write(text);
      }
    }

    return res.end();

  } catch (error) {
  console.error("========== PRIME API ERROR ==========");
  console.error("Message:", error?.message);
  console.error("Status:", error?.status);
  console.error("Full Error:", error);
  console.error("=====================================");

  if (!res.headersSent) {
    return res.status(500).json({
      error: "PRIME API Error",
      details:
        process.env.NODE_ENV !== "production"
          ? error?.message
          : "Unable to generate response.",
    });
  }

  return res.end();
}
}