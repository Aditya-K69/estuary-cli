import express from "express";
import { configDotenv } from "dotenv";
configDotenv();

import { gptResponse } from "./controller/gpt4-mini.js";
import { geminiResponse } from "./controller/gemini-flash.js";
import { evaluatorResponse } from "./controller/evaluator.js";

const PORT = process.env.PORT;
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  return res.json({
    hello: "world",
  });
});

app.post("/testgpt", async (req, res) => {
  try {
    const prompt = req.body.prompt;
    const modelResponse = await gptResponse(prompt);

    return res.json({
      success: true,
      output: modelResponse,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

app.post("/testgemini", async (req, res) => {
  try {
    const prompt = req.body.prompt;
    const result = await geminiResponse(prompt);

    return res.status(200).json({
      success: true,
      output: result,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

app.post("/evaluate", async (req, res) => {
  try {
    const prompt = req.body.prompt;
    const result = await evaluatorResponse(prompt);

    return res.status(200).json({
      success: true,
      output: result,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
});

app.listen(PORT, () => {
  console.log(`SERVER STARTED AT http://localhost:${PORT}`);
});
