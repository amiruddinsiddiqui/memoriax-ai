import { model } from "../config/gemini.config.js";
import { Facts } from "@project/shared/model/fact.model";
import {
    upsertVector,
    deleteVector,
    deleteAllVectors,
    similaritySearchHelper
} from "@project/shared/service/vector.service";
import { finalPrompt4NewFact } from "../util/promptUtil.js";


export const reconcileMemory = async (userId) => {

    // TODO: extract last 30 min convo form pinecone
    const memoryLogs = await similaritySearchHelper(" ", userId);

    const THIRTY_MINUTES = 30 * 60;
    const cutoffTs = Math.floor(Date.now() / 1000) - THIRTY_MINUTES;

    const recentOnly = memoryLogs.filter(
        doc => doc.metadata.createdAt >= cutoffTs
    );

    // if (recentLogs.length === 0) return;

    const currentFacts = await Facts.find({ userId });

    const memText = recentOnly.map(log => `${log.metadata.createdAt} - ${log.pageContent}`);
    const prompt = finalPrompt4NewFact(JSON.stringify(currentFacts), memText);

    // console.log('\n',prompt, '\n');

    const result = await model.generateContent(prompt);
    console.log(result.response.text())
    const { actions } = JSON.parse(result.response.text());

    // pass the actions/plan to the executioner
    await executeMemoryPlan(userId, actions);
};


async function executeMemoryPlan(userId, actions) {
    for (const item of actions) {
        if (!item || item.action === "NONE") continue;

        // console.log(item.action, '\n')

        if (item.action === "UPDATE") {
            if (!item.factId) continue;

            const oldFact = await Facts.findOne({ factId: item.factId, userId });
            if (!oldFact) continue;

            const newVectorId = await upsertVector(item.newValue, userId);

            await deleteVector(userId, oldFact.vectorId);

            await Facts.updateOne(
                { factId: item.factId, userId },
                {
                    text: item.newValue,
                    vectorId: newVectorId,
                    category: item.category
                }
            );
        }

        // insert new fact about user
        else if (item.action === "INSERT") {
            const newVectorId = await upsertVector(item.newValue, userId);
            await Facts.create({
                userId,
                factId: crypto.randomUUID(),
                vectorId: newVectorId,
                text: item.newValue,
                category: item.category
            });
        }

        // remove fact entirely
        else if (item.action === "DELETE") {
            if (!item.factId) continue;

            const fact = await Facts.findOne({ factId: item.factId, userId });
            if (!fact) continue;

            await deleteVector(userId, fact.vectorId);
            await Facts.deleteOne({ factId: item.factId, userId });
        }
    }
}