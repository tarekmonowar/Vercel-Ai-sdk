import { createOpenAI } from "@ai-sdk/openai";
import { createClient } from "@supabase/supabase-js";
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

/** Supabase config */
const supabasePrivateKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!supabasePrivateKey)
  throw new Error(`SUPABASE_SERVICE_ROLE_KEY is missing or invalid`);
const url = process.env.SUPABASE_URL;
if (!url) throw new Error(`SUPABASE_URL is missing or invalid`);
export const supabase = createClient(url, supabasePrivateKey);
