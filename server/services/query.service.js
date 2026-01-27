import { similaritySearch } from '@project/shared/service/vector.service'
import { generateAIResponse } from "./gemini.service.js";
import { memoryService } from "./memory.service.js";
import { Facts } from "@project/shared/model/fact.model";

export const queryService = async (query, userId) => {
    try {
        const response = await similaritySearch(query, userId)

        // chat history from pinecone vectorstore
        const vectorMemText = response
            .map(doc => `(${doc.metadata.createdAt}) ${doc.pageContent}`)
            .join("\n");

        // user's hard facts from mongoDB
        const hardFacts = await Facts.find({ userId });
        const factsOfUser = hardFacts.map(f => `${f.updatedAt}-${f.text}`).join(", ");

        // console.log('\n',factsOfUser,'\n');

        const result = await generateAIResponse(vectorMemText, query, factsOfUser);
        console.log(result.response.text())
        const data = result.response.text();

        memoryService(query, userId); // background job

        return data;
    } catch (e) {
        throw e;
    }
}



