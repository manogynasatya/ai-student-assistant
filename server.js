import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post("/ask", async (req, res) => {

  const { text, mode } = req.body;

  let prompt = "";

  if (mode === "explain") {
    prompt = `Explain this concept simply: ${text}`;
  }

  if (mode === "summarize") {
    prompt = `Summarize this text: ${text}`;
  }

  if (mode === "notes") {
    prompt = `Generate short study notes for: ${text}`;
  }

  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const result = await model.generateContent(prompt);
  const response = result.response.text();

  res.json({ answer: response });

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});