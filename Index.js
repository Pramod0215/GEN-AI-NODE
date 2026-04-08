import OpenAI from 'openai';
import { OPENAI_KEY } from './Config.js';

const project = "Node js with Gen AI";

console.log(`Welcome to ${project}!`);

const client = new OpenAI({ apiKey: OPENAI_KEY });


const response = await client.responses.create({
    model: "gpt-5.4",
    input: "Write a one-sentence bedtime story about a unicorn."
});

console.log(response.output_text);