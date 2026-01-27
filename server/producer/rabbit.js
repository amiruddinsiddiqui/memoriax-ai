import amqp from "amqplib";
import { config } from "dotenv";
config();

let channel;

export async function initRabbit() {
    const connection = await amqp.connect(process.env.RABBITMQ_URL);
    channel = await connection.createChannel();

    const FINAL_QUEUE = process.env.FINAL_QUEUE;
    const DELAY_QUEUE = process.env.DELAY_QUEUE;

    // delay queue
    await channel.assertQueue(DELAY_QUEUE, {
        durable: true,
        arguments: {
            "x-message-ttl":  20 * 1000, // 20 sec
            "x-dead-letter-exchange": "",
            "x-dead-letter-routing-key": FINAL_QUEUE
        }
    });

    // final queue
    await channel.assertQueue(FINAL_QUEUE, { durable: true });

    return channel;
}

export function getChannel() {
    if (!channel) {
        throw new Error("RabbitMQ channel not initialized");
    }
    return channel;
}
