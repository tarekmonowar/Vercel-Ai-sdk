import { createOpenAI } from "@ai-sdk/openai";
import dotenv from "dotenv";
dotenv.config();

if (!process.env.OPENAI_API_KEY) {
  throw new Error("Missing OPENAI_API_KEY environment variable");
}

if (!process.env.AI_URL) {
  throw new Error("Missing AI_URL environment variable");
}

if (!process.env.EMBEDDING_MODEL_NAME) {
  throw new Error("Missing EMBEDDING_MODEL_NAME environment variable");
}

if (!process.env.AI_MODEL) {
  throw new Error("Missing AI_MODEL environment variable");
}

export const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.AI_URL,
});
