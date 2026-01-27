import {config} from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.resolve(__dirname, '../../server/.env') });
import amqp from 'amqplib';
import { reconcileMemory } from "./services/reconcileMemory.js";
import {db} from '@project/shared/db';
import {ReconciliationLock} from "@project/shared/model/reconciliationLock.model";

async function startWorker() {
    try {
        await db();
        const connection = await amqp.connect(process.env.RABBITMQ_URL);
        const channel = await connection.createChannel();

        const queueName = process.env.FINAL_QUEUE;
        await channel.assertQueue(queueName, { durable: true });

        // console.log(`[*] Worker started. Listening for memory tasks in: ${queueName}`);

        await channel.consume(queueName, async (msg) => {
            if (msg !== null) {
                const userId = msg.content.toString();

                try {
                    // console.log(`[x] Reconciling memory for user: ${userId}`);
                    await reconcileMemory(userId);

                    // release lock
                    await ReconciliationLock.deleteOne({ userId });

                    // acknowledge the message so it's removed from the queue
                    channel.ack(msg);
                } catch (err) {
                    console.error("Worker Error:", err);
                    channel.nack(msg, false, false);
                }
            }
        });
    } catch (error) {
        console.error("RabbitMQ Connection Error:", error);
    }
}

startWorker()
    .then(r => console.log('worker is ready to consume messages'))
    .catch(r => console.log('sth went wrong while consuming messages', r.error));