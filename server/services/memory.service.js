import { publishEvent } from "../producer/messageProducer.js";
import {updateVector, upsertVector} from "@project/shared/service/vector.service";

export const memoryService = async (query, userId) => {
    try {
        if (!isMemWorthy(query)) return;
        await upsertVector(query, userId);
        await publishEvent(userId); // push job to rabbitmq worker
    } catch (e) {
        console.log(e)
    }
}

function isMemWorthy(text){
    if (!text) return false;

    const lowValue = ["hi", "hello", "thanks", "ok", "okay", "cool", "lol", "thank you", "yes", "no"];
    if (lowValue.includes(text.toLowerCase().trim())) return false;

    if (text.length < 8) return false; // short reactions

    return true;
}

// update the memory in the pinecone after each cosine similarity search
export const reinforceUsedMemories = async (docs, userId) => {
    try {
        for(const doc of docs){
            const metadata = doc.metadata

            const vectorId = metadata.vectorId
            let accessCount = metadata.accessCount+1;
            const updatedImportance = Math.min(metadata.importance+0.01, 1.0);

            const data = {
                vectorId,
                accessCount,
                updatedImportance
            }
            await updateVector(userId, data);
        }
    } catch (e) {
        console.log(e)
    }
}