import { ChatOpenAI, OpenAI } from "@langchain/openai";
import prompt from "./prompt.js";
import fs from "node:fs";
import say from "say";
import 'dotenv/config'
const model = new ChatOpenAI({
    apiKey: process.env.OpenAI_API_KEY,
    maxTokens:1000
});



function speakText(text) {
  say.speak(text)
}

const chain = prompt.pipe(model);

async function askLLM(userInput, history = [], scratchpad = []) {
  const response = await chain.invoke({
    input: userInput,
    chat_history: history,        // Array of messages
    agent_scratchpad: scratchpad, // Internal reasoning
  });
  return response.content;
}

export default askLLM;

(async () => {
  const response = await askLLM("I want to learn maths");
  speakText(response)
})();

