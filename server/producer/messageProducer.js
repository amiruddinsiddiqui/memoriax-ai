import { config } from "dotenv";
config();

import { getChannel } from "./rabbit.js";
import {ReconciliationLock} from "@project/shared/model/reconciliationLock.model";

export async function publishEvent(userId) {
    const channel = getChannel();

    const exists = await ReconciliationLock.findOne({ userId });
    if (exists) return; // already queued

    // Create lock
    await ReconciliationLock.create({ userId });

    const delay_queue = process.env.DELAY_QUEUE;
    // send userId to delay queue
    await channel.sendToQueue(
        delay_queue,
        Buffer.from(userId),
        { persistent: true }
    );
}

