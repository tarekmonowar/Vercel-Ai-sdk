import { openai, supabase } from "./config.js";
import { embed } from "ai";

const SIMILARITY_MATCH_COUNT = 3;
const EMBEDDING_MODEL_NAME = process.env.EMBEDDING_MODEL_NAME;

export async function retrieveSimilarDocs(query) {
  // Create vector embeddings based on the query

  const { embedding } = await embed({
    model: openai.textEmbeddingModel(EMBEDDING_MODEL_NAME),
    value: query,
  });

  //retrieve similar docs from supabase based on embeddings
  const { data: documents, error: matchError } = await supabase.rpc(
    "match_documents",
    {
      query_embedding: embedding,
      match_count: SIMILARITY_MATCH_COUNT,
    },
  );

  if (matchError) {
    throw new Error(`Failed to fetch docs from supabase. Error: ${matchError}`);
  }

  return documents;
}
