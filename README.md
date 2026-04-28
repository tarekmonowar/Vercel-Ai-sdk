# What I Learned: Vercel AI SDK & Agentic Retrieval

This project represents a comprehensive deep dive into the **Vercel AI SDK**,
exploring how to build robust, AI-powered applications that combine general text
generation, precise structured outputs, embeddings-based Retrieval-Augmented
Generation (RAG), and sophisticated agentic tool calling.

Below is a breakdown of the key concepts and implementations I learned through
building this project.

## 1. Vercel AI SDK Core Concepts

The AI SDK simplifies the process of interacting with Large Language Models
directly in TypeScript/Node.js. Throughout this project, I used core functions
like `generateText`, `generateObject`, and `embed` to create versatile
interactions with the model.

### General Text Generation (`generateText`)

- Used `generateText` for straightforward interactions, such as answering
  general queries.
- Created fallback mechanisms: If no relevant data was found during a RAG
  lookup, the system fell back to a standard prompt to try and address the
  user's issue gracefully based on general knowledge.

### Structured Output Generation (`generateObject`)

- Discovered how to force LLMs to output predictable, structured JSON by using
  `generateObject` coupled with **Zod validation schemas**.
- Implemented a **classification gateway**: Before blindly running a full RAG
  pipeline or general prompt, the LLM evaluates the prompt to determine whether
  it necessitates `RETRIEVAL` or is just a `GENERAL` question. This saves
  resources and speeds up simple queries.

## 2. Embeddings & Vector Search (RAG)

To make the AI capable of answering unique questions about specific
documentation (e.g., Scrimba help docs), I learned how to process documents and
implement semantic searches.

- **`embed` function:** Used the Vercel AI SDK to transform text strings (user
  queries) into vector embeddings representing semantic meaning.
- **Vector Database Integration:** Connected to **Supabase** (using `pgvector`)
  to perform similarity matching (`match_documents` RPC hook) comparing the
  query vector against our embedded markdown docs.
- Combined the retrieved, relevant document chunks with a robust system prompt,
  grounding the AI and preventing hallucination.

## 3. Agentic Tool Calling

Moving beyond basic RAG, I explored dynamic workflows where the LLM itself
determines _how_ and _when_ to fetch data.

- **Providing Tools to the Model:** I injected custom tools (like
  `knowledgeBaseTool`) into the `generateText` capability.
- **Integrating Third-Party Tools:** Learned to wire up internal LLM
  capabilities, such as OpenAI's integrated `openai.tools.webSearchPreview`.
- **Multi-step Execution:** Configured the LLM loop
  (`stopWhen: stepCountIs(...)`) so the model can pause, decide to invoke a
  tool, parse the result returned from the local environment, and use it to form
  a final summary answer smoothly.

## Summary

By combining these concepts, I learned how to build a smart, context-aware
system. It starts by classifying the user's intent to skip unnecessary
processing, retrieves semantically similar data accurately from a vector
database, and delegates complex operations to local LLM tools for web searching
and specific knowledge base queries.
