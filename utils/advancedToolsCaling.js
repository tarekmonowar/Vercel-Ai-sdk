import "dotenv/config";
import { openai } from "../config.js";
import { generateText, tool, stepCountIs } from "ai";
import { embed } from "ai";
import { z } from "zod";

const EMBEDDING_MODEL_NAME = process.env.EMBEDDING_MODEL_NAME;
const aiModel = openai(process.env.AI_MODEL);

const PRICE_TABLE = {
  milk: 1.59,
  bread: 2.49,
  eggs: 3.29,
  apple: 0.89,
  banana: 0.59,
};

async function main() {
  // Uncomment the one you're working on:
  // await singleToolCallExercise();
  // await multipleToolCallsExercise();
  await summarizeWithStopWhenExercise();
}

main().catch(console.error);

async function singleToolCallExercise() {
  // TODO A: Define the tool (use z.object({ item: z.string() })).
  const priceLookup = tool({
    description: "Return the price in USD for a grocery item.",
    inputSchema: z.object({
      item: z.string(),
    }),
    execute: async ({ item }) => ({
      // TODO: read and return price from PRICE_TABLE (fallback to null if not found)
      item,
      price: PRICE_TABLE[item.toLowerCase()] ?? null,
    }),
  });

  // TODO B & C: Ask for milk price and pass your tool into generateText
  const result = await generateText({
    model: aiModel,
    tools: {
      priceLookup,
    },
    prompt: "How much does milk cost?",
  });

  // TODO D: Inspect what the model asked the tool to do and what came back
  console.log("--- Tool Calls ---");
  console.log(result.toolCalls);
  console.log("--- Tool Results ---");
  console.log(result.toolResults);

  console.log("\n--- Final Text ---");
  console.log(result.text);
}

async function multipleToolCallsExercise() {
  const priceLookup = tool({
    description: "Return the price in USD for a grocery item.",
    inputSchema: z.object({ item: z.string() }),
    execute: async ({ item }) => ({
      item,
      price: PRICE_TABLE[item.toLowerCase()] ?? null,
    }),
  });

  // TODO B: Define deliveryEta tool with input: { address: string }
  const deliveryEta = tool({
    description: "Estimate delivery time in minutes to a given address.",
    inputSchema: z.object({
      address: z.string(),
    }),
    execute: async ({ address }) => {
      // Pretend calculation:
      const eta = 20 + Math.floor(Math.random() * 21); // 20–40 min
      return { address, etaMinutes: eta };
    },
  });

  // TODO C: Ask a question that likely triggers both tools
  const result = await generateText({
    model: aiModel,
    tools: { priceLookup, deliveryEta },
    prompt:
      "How much do milk and bread cost, and how long to deliver to 221B Baker Street?",
  });

  // TODO D: Inspect tool calls/results
  console.log("--- Tool Calls ---");
  console.log(result.toolCalls);
  console.log("--- Tool Results ---");
  console.log(result.toolResults);

  console.log("\n--- Final Text ---");
  console.log(result.text);
}

/**
 * By default tool calls only return results returned by the execute function. In order to instruct the model to summarize the tool results, use the `stopWhen` property to tell the model to auto-loop. After tools run, send their results back into the model for another turn so it can use them and produce text. `stepCountIs(n)` puts a hard ceiling on how many model turns you trigger.
 */

async function summarizeWithStopWhenExercise() {
  const NUMBER_OF_STEPS = 3;

  // TODO A: Define tools
  const priceLookup = tool({
    description: "Return the price in USD for a grocery item.",
    inputSchema: z.object({ item: z.string() }),
    execute: async ({ item }) => ({
      item,
      price: PRICE_TABLE[item.toLowerCase()] ?? null,
    }),
  });

  const deliveryEta = tool({
    description: "Estimate delivery time in minutes to a given address.",
    inputSchema: z.object({ address: z.string() }),
    execute: async ({ address }) => {
      const eta = 20 + Math.floor(Math.random() * 21);
      return { address, etaMinutes: eta };
    },
  });

  // TODO B: Enable auto-loop summarization
  const result = await generateText({
    model: aiModel,
    tools: { priceLookup, deliveryEta },
    stopWhen: stepCountIs(NUMBER_OF_STEPS),
    prompt:
      "I want to buy eggs and a banana. Use tools to check prices and tell me the total cost, then estimate delivery time to 221B Baker Street.",
  });

  // TODO C: Inspect all steps & final
  console.log("--- ALL STEPS (auto-loop) ---");
  console.log(
    result.steps.map((s, i) => ({
      step: i + 1,
      type: s.type,
      toolCalls: s.toolCalls,
      toolResults: s.toolResults,
      text: s.text,
    })),
  );

  console.log("\n--- Final Summary ---");
  console.log(result.text);
}

// vercel response objevct
// {
//   text: string,
//   toolCalls: ToolCall[],
//   toolResults: ToolResult[],
//   finishReason: "stop" | "tool-calls" | "length" | ...,
//   usage: {
//     promptTokens: number,
//     completionTokens: number,
//     totalTokens: number
//   },
//   steps: StepResult[],
//   response: {...}
// }
