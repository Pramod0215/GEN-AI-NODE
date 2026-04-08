import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_KEY } from "./Config.js";

if (!GEMINI_KEY) {
  console.error("GEMINI_API_KEY is missing. Set it in .env or environment variables.");
  process.exit(1);
}

const google = new GoogleGenerativeAI(GEMINI_KEY);
const model = google.getGenerativeModel({ model: "gemini-3-flash-preview" });

async function main() {
  try {
    const response = await model.generateContent("Explain how AI works in a few words");
    const text = typeof response.text === 'function' ? await response.text() : response.text;
    console.log(text);
  } catch (error) {
    console.error("Error generating content:", error);
  }
}

main();