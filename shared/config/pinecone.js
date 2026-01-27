import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";
import { PineconeStore } from "@langchain/pinecone";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

import { config } from "dotenv";

config();

const pinecone = new PineconeClient();

// Will automatically read the PINECONE_API_KEY env var
const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX);

const embeddings = new GoogleGenerativeAIEmbeddings({
    apiKey: process.env.GEMINI_API_KEY,
    model:"text-embedding-004"
})

export const vectorStore = await PineconeStore.fromExistingIndex(
    embeddings,
    {
        pineconeIndex,
        maxConcurrency:1, // langchain can send 4 at max parallel api request to pinecone
    }
);