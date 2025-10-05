import { ChatOpenAI, OpenAI } from "@langchain/openai";
import prompt from "./prompt.js";
import fs from "node:fs";
import say from "say";
const model = new ChatOpenAI({
    apiKey: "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",
    maxTokens: 1000,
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

