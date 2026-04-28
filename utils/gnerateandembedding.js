import "dotenv/config";
import { openai } from "../config.js";
import { generateText } from "ai";
import { embed } from "ai";

const EMBEDDING_MODEL_NAME = process.env.EMBEDDING_MODEL_NAME;
const aiModel = openai(process.env.AI_MODEL);

async function main() {
  const textToEmbed = await generateResponse();

  await generateEmbeddings(textToEmbed);
}

main();

async function generateResponse() {
  const { text } = await generateText({
    model: aiModel,
    prompt: "Write a brief poem.",
  });

  console.log(`Generated response: ${text}\n\n`);
  return text;
}

async function generateEmbeddings(textToEmbed) {
  // 'embedding' is a single embedding object (number[])
  const { embedding } = await embed({
    model: openai.textEmbeddingModel(EMBEDDING_MODEL_NAME),
    value: textToEmbed,
  });

  console.log(`Embedding generated: ${embedding}`);
}
