import Anthropic from "@anthropic-ai/sdk";
import * as dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const client = new Anthropic();

let messages = [];

function addUserMessage(messages, content: string) {
  messages.push({ role: "user" as const, content });
}

function addAssistantMessage(messages, content: string) {
  messages.push({ role: "assistant" as const, content });
}

async function chat(messages) {
  const response = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages,
  });
  return (response.content[0] as any).text;
}

async function main() {
  addUserMessage(messages, "Define quantum computing in one sentence");
  const answer = await chat(messages);
  addAssistantMessage(messages, answer);

  console.log("Claude:", answer);
  console.log("History:", messages);
}

main();
