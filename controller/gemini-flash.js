import OpenAI from "openai";

export async function geminiResponse(userPrompt) {
  try {
    const openai = new OpenAI({
      apiKey: process.env.GEMINI_API_KEY,
      baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
    });
    const response = await openai.chat.completions.create({
      model: process.env.CANDIDATE1,
      max_completion_tokens: 1024,
      messages: [
        {
          role: "system",
          content: `An assistant that responds to the user query in a helpful and technical manner. Assumes user to be a amateur and provides simple easy to understand answers that are still technical in depth without being overly technical. The responses are concise and short, but not too short. `,
        },
        {
          role: "user",
          content: userPrompt,
        },
      ],
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("GEMINI Agent Error", error);
    throw error;
  }
}
