import cron from "node-cron";
import { pineconeIndex } from "@project/shared/pinecone";
import User from "../models/user.model.js";

// run every monday at 2am = 0 2 * * 1
cron.schedule("0 2 * * 1", async () => {
    console.log("running memory decay job...");

    const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
    const cutoffTime = Math.floor(Date.now() - THIRTY_DAYS);

    try {
        const users = await User.find({}, {_id:1}); // from User model return only users' id
        for (const user of users){
            const userId = user._id.toString();
            console.log(`processing decay for user: ${userId}`);

            try {
                await pineconeIndex.namespace(userId).deleteMany({
                    importance: { "$lte": 0.7 },
                    lastAccessed: { "$lt": cutoffTime }
                });
                console.log("memory decay completed for ", userId);
            } catch (err) {
                // if status code is 404, the namespace is just empty and move on
                if (err.status === 404 || err.name === 'PineconeNotFoundError') {
                    console.log(`namespace ${userId} is empty!!!`);
                } else {
                    console.error(`error deleting for ${userId}:`, err.message);
                }
            }

        }
    } catch (err) {
        console.error("cron job failed:", err);
    }
});
