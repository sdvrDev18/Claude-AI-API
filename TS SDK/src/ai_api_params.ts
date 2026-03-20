import Anthropic from "@anthropic-ai/sdk";
import * as dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const client = new Anthropic();

const systemPrompt = `
Always provide the reason behind your response
Always provide the shortest and simplest answer possible
`;

const message1 = [
  {
    role: "user" as const,
    content: "Hello claude, generate a small sample JSON",
  },
];

const message2 = [
  ...message1,
  { role: "assistant" as const, content: "" },
  {
    role: "user" as const,
    content: "Can you tell me what are the main keys in the generated JSON?",
  },
];

async function Main(num: number, val: Anthropic.MessageParam[]) {
  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: val,
    system: systemPrompt,
    temperature: 0.5,
    // stop_sequences: ["!"]
  });

  console.log(`API no. ${num}`, message.content);

  if (num === 1) message2[1].content = (message.content[0] as any).text;
}

(async () => {
  await Main(1, message1);
  await Main(2, message2);
})();
