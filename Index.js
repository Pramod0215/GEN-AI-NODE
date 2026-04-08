import OpenAI from 'openai';
import { OPENAI_KEY } from './Config.js';

const project = "Node js with Gen AI";
console.log(`Welcome to ${project}!`);

if (!OPENAI_KEY) {
  console.error("OPENAI_API_KEY is missing. Set it in .env or environment variables.");
  process.exit(1);
}

const client = new OpenAI({ apiKey: OPENAI_KEY });
const prompt = "What is the capital of France?";

try {
  const response = await client.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: prompt }],
  });

  console.log(response.choices?.[0]?.message?.content ?? "No response text returned.");
} catch (error) {
  console.error("OpenAI API error:", error.message ?? error);
}
