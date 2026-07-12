import { Agent, run } from "@openai/agents";

const gptSystemPrompt = `
Ensure the response is accurate, relevant, and focused on the user's request.
Use language that is clear and easy to understand without being overly simplistic or overly technical.
Keep the response concise while including all necessary information. Avoid unnecessary detail or repetition.
If you are uncertain about any information, explicitly state your uncertainty instead of guessing or fabricating an answer.
Prioritize accuracy, clarity, relevance, and completeness in every response.
`;

const gptAgent = new Agent({
  name: "GPT Agent",
  model: process.env.CANDIDATE2,
  modelSettings: {
    maxTokens: 1024,
  },
  instructions: gptSystemPrompt,
});

export async function gptResponse(userPrompt) {
  try {
    const gptResult = await run(gptAgent, userPrompt);
    return gptResult.finalOutput;
  } catch (error) {
    console.error("GPT Agent Error:", error);
    throw error;
  }
}
