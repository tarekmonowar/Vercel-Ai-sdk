/**
 * OpenAI's Responses API has a built-in web search tool that can be used to search the web and return search results. This tool is called web_search_preview and is accessed via the openai provider.

 */

import { generateText } from "ai";
import { openai } from "./config";

const query = "What is the latest openai large language model?";
const llmModel = "gpt-5.1-chat";

async function main(query) {
  await webSearch(query);
}

main(query);

async function webSearch(query) {
  const { text, sources } = await generateText({
    model: openai.responses(llmModel),
    prompt: query,
    tools: {
      web_search_preview: openai.tools.webSearch(),
    },
  });

  console.log(`Text: ${text}\n\n`);
  console.log("Sources:\n", JSON.stringify(sources, null, 2));
}
