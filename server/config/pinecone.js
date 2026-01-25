// Import the Pinecone library
import { Pinecone } from '@pinecone-database/pinecone';
import { config } from "dotenv";
config();

// Initialize a Pinecone client with your API key
export const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

// Convert the text into numerical vectors that Pinecone can index
export const initPinecone = async (text) => {
    const model = 'llama-text-embed-v2';
    try {
        const embeddings = await pc.inference.embed({
            model:model,
            inputs:[text],
            parameters:{
                inputType: 'passage',
                truncate: 'END'
            }
        });
        console.log(embeddings);
        return embeddings;
    } catch (e) {
        console.log(e);
    }
}