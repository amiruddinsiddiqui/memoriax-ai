import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";
import {PineconeEmbeddings, PineconeStore} from "@langchain/pinecone";
import { GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";

import {config} from "dotenv";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.resolve(__dirname, '../../server/.env') });

const pinecone = new PineconeClient();

// Will automatically read the PINECONE_API_KEY env var
export const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX);


// const embeddings = new GoogleGenerativeAIEmbeddings({
//     model: "gemini-embedding-001",
// })

const embeddings = new PineconeEmbeddings({
    // Pinecone handles the model and the 768 dimensions automatically
    model: "multilingual-e5-large",
    apiKey: process.env.PINECONE_API_KEY,
});

// "text-embedding-004"
export const vectorStore = await PineconeStore.fromExistingIndex(
    embeddings,
    {
        pineconeIndex,
        maxConcurrency:1, // langchain can send 1 at max parallel api request to pinecone
    }
);