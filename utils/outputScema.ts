import "dotenv/config";
import { openai } from "../config.js";
import { generateObject } from "ai";
import { embed } from "ai";
import { z } from "zod";

const EMBEDDING_MODEL_NAME = process.env.EMBEDDING_MODEL_NAME;
const aiModel = openai(process.env.AI_MODEL);

async function main() {
  // Generate a basic structured output
  // await basicStructuredOutput()

  // Generate structured output based on classification requirements
  // await classificationStructuredOutput();

  // Exercise: Define a schema and generate structured output for a sandwich order
  // await basicStructuredOutputExercise();

  // Exercise: Define a schema and generate structured output for classifying a user message
  await classificationStructuredOutputExercise();
}

main();

async function basicStructuredOutput() {
  const result = await generateObject({
    model: aiModel,
    schemaName: "recipe",
    schemaDescription: "A recipe for pizza.",
    schema: z.object({
      name: z.string(),
      ingredients: z.array(
        z.object({
          name: z.string(),
          amount: z.string(),
        }),
      ),
      steps: z.array(z.string()),
    }),
    prompt: "Generate a pizza recipe.",
  });

  console.log(JSON.stringify(result.object, null, 2));
}

async function classificationStructuredOutput() {
  const result = await generateObject({
    model: aiModel,
    schemaName: "customer_review", //make sure there are no spaces
    schemaDescription: "Classification of customer reviews.",
    schema: z.object({
      reasoning: z
        .string()
        .describe("Brief reasoning for the classification choice."),
      type: z
        .enum(["positive", "negative"]) // An enum type is a special data type that enables for a variable to be a set of predefined constants
        .describe("Sentiment of the customer review"),
    }),
    prompt:
      "Classify the customer review below" +
      "\n\n" +
      "I tried the app and it worked exactly as I expected.",
  });

  console.log(JSON.stringify(result.object, null, 2));
}

async function basicStructuredOutputExercise() {
  // TODO A: Define the schema
  const sandwichSchema = z.object({
    // size: ...
    size: z
      .enum(["small", "medium", "large"])
      .describe("Overall size of the sandwhich."),
    // bread: ...
    bread: z.string().describe("Type of bread e.g. wheat, white..."),
    // toasted: ...
    toasted: z.boolean().describe("Whether the sandwhich will be toasted"),
    // toppings: ...
    toppings: z
      .array(z.string())
      .min(1)
      .describe("One or more toppings like tomato, lettuce, pickles."),
    // notes: ...
    notes: z
      .string()
      .optional()
      .describe('Optional free-text notes like "cut in half'),
  });

  // TODO B: Generate structured output for this order
  const prompt = `
Make a sandwich order with these details:
- small turkey sandwich on sourdough
- toppings: lettuce, tomato, pickles
- toasted: yes
- note: "cut in half"
  `.trim();

  const result = await generateObject({
    model: aiModel,
    schemaName: "sandwich_order", // no spaces
    schemaDescription: "A simple sandwich order.",
    schema: sandwichSchema,
    prompt,
  });

  // TODO C: Print JSON
  console.log(JSON.stringify(result.object, null, 2));
}

async function classificationStructuredOutputExercise() {
  // TODO A: Define the schema
  const messageClassSchema = z.object({
    // reasoning: ...
    reasoning: z
      .string()
      .describe("Brief explanation for why this label fits."),
    // label: ...
    label: z
      .enum(["compliment", "complaint", "question"])
      .describe("high-level category of the message"),
  });

  // TODO B: Pick one message to classify:
  const message = "Your app keeps crashing on startup. Please fix this ASAP!!!";

  const result = await generateObject({
    model: aiModel,
    schemaName: "message_classification",
    schemaDescription: "Classify a user message.",
    schema: messageClassSchema,
    prompt: "Classify the user message below:\n\n" + `Message: "${message}"`,
  });

  // TODO C: Print JSON
  console.log(JSON.stringify(result.object, null, 2));
}
