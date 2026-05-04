import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.AI_API_KEY,
});

app.post("/generate", async (req, res) => {
  try {
    const { type, input } = req.body;

    let prompt = `
You are a professional content writer.

Task: Write a ${type}

Topic: ${input}

Requirements:
- Clear structure
- Engaging tone
- Concise and relevant
`;

    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: "You are an AI writing assistant." },
        { role: "user", content: prompt }
      ]
    });

    res.json({
      result: response.choices[0].message.content
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});