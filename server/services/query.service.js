import { similaritySearchHelper } from '@project/shared/service/vector.service'
import { generateAIResponse } from "./gemini.service.js";
import {memoryService, reinforceUsedMemories} from "./memory.service.js";
import { Facts } from "@project/shared/model/fact.model";

export const queryService = async (query, userId) => {
    try {
        const response = await similaritySearchHelper(query, userId)
        const usedDocs = response.slice(0, 2);
        // console.log(usedDocs)
        // chat history from pinecone vector store
        const vectorMemText = usedDocs
            .map(doc => `(${doc.metadata.createdAt}) ${doc.pageContent}`)
            .join("\n");
        // console.log(vectorMemText);
        // user's hard facts from mongoDB
        const hardFacts = await Facts.find({ userId });
        const factsOfUser = hardFacts.map(f => `${f.updatedAt}-${f.text}`).join(", ");

        // console.log('\n',factsOfUser,'\n');

        const result = await generateAIResponse(vectorMemText, query, factsOfUser);
        // console.log(result.response.text())
        const data = result.response.text();

        memoryService(query, userId).catch(e=>console.error(e));
        reinforceUsedMemories(usedDocs, userId).catch(e => console.error(e))

        return data;
    } catch (e) {
        console.error(e);
        throw e;
    }
}



