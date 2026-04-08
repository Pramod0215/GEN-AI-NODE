import OpenAI from 'openai';
import { OPENAI_KEY } from './Config.js';

const project = "Node js with Gen AI";

console.log(`Welcome to ${project}!`);

const client = new OpenAI({ apiKey: OPENAI_KEY });


try {
    const response = await client.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: "Write a one-sentence bedtime story about a unicorn." }],
    });

    console.log(response.choices[0].message.content);
} catch (error) {
    console.error("Error with OpenAI API:", error.message);
}