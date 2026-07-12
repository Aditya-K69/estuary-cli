import OpenAI from "openai";
import { gptResponse } from "./gpt4-mini.js";
import { geminiResponse } from "./gemini-flash.js";

export async function evaluatorResponse(prompt) {
  try {
    const [gptResult, geminiResult] = await Promise.all([
      gptResponse(prompt),
      geminiResponse(prompt),
    ]);

    const client = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPEN_ROUTER_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: process.env.EVALUATOR,
      stream: true,
      messages: [
        {
          role: "system",
          content: `You are an evaluator. You will be given the original user prompt along with two candidate responses. Your task is to synthesize a single response that combines the strengths of both while correcting any inaccuracies. Prioritize accuracy, relevance, clarity, depth, ease of understanding, and articulation. If either response contains incorrect or uncertain information, prefer the more accurate one. Return only the final synthesized response.`,
        },
        {
          role: "user",
          content: `
Original User Prompt:
${prompt}

Response 1 (GPT):
${gptResult}

Response 2 (Gemini):
${geminiResult}
`,
        },
      ],
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("Evaluator Error:", error);
    throw error;
  }
}

export async function evaluatorResponseStream(prompt, onToken) {
  try {
    const [gptResult, geminiResult] = await Promise.all([
      gptResponse(prompt),
      geminiResponse(prompt),
    ]);

    const client = new OpenAI({
      baseURL: "https://openrouter.ai/api/v1",
      apiKey: process.env.OPEN_ROUTER_API_KEY,
    });

    const stream = await client.chat.completions.create({
      model: "tencent/hy3:free",
      stream: true,
      messages: [
        {
          role: "system",
          content:
            "You are an evaluator. Synthesize the best possible response from the provided model outputs.",
        },
        {
          role: "user",
          content: `
Original Prompt:
${prompt}

GPT Response:
${gptResult}

Gemini Response:
${geminiResult}
`,
        },
      ],
    });

    let finalAnswer = "";

    for await (const chunk of stream) {
      const token = chunk.choices?.[0]?.delta?.content;

      if (!token) continue;

      finalAnswer += token;

      if (onToken) {
        onToken(token);
      }
    }

    return finalAnswer;
  } catch (error) {
    console.error("Evaluator Error:", error);
    throw error;
  }
}
