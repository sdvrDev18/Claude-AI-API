import Anthropic from "@anthropic-ai/sdk";
import * as dotenv from "dotenv";

dotenv.config({ path: "../../.env" });

const client = new Anthropic();

const prompt =
  "Generate three different sample AWS CLI commands in JSON format.";

async function main() {
  const message = await client.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: [
      { role: "user", content: prompt },
      { role: "assistant", content: "json" },
    ],
    stop_sequences: ["```"],
  });

  if (message.content) {
    const response = (message.content[0] as any).text;
    const trimmedMessage = response.trim();

    console.log(trimmedMessage);
  }
}

main();
