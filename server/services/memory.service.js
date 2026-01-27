import { publishEvent } from "../producer/messageProducer.js";
import { upsertVector } from "@project/shared/service/vector.service";

export const memoryService = async (query, userId) => {
    try {
        if (!isMemWorthy(query)) return;
        await upsertVector(query, userId); // async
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