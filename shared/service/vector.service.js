import { vectorStore } from "../config/pinecone.js";
import { pineconeIndex } from "../config/pinecone.js";
import { Document } from "@langchain/core/documents";
import crypto from "crypto";


export const upsertVector = async (text, userId) => {
    try {
        const id = crypto.randomUUID();
        // langchain embeds the text and upserts both the vector and the original text into pinecone
        await vectorStore.addDocuments(
            [
                new Document({
                    pageContent: text,
                    metadata: {
                        userId,
                        vectorId: id,
                        type: "memory",
                        createdAt: Date.now(),
                        lastAccessed: Date.now(),
                        importance: 0.6,
                        accessCount: 0,
                    },
                }),
            ],
            {
                namespace: userId,
                ids: [id]
            }
        );
        return id;
    } catch (e) {
        console.log(e)
        throw e;
    }
}

export const similaritySearchHelper = async (query, userId) => {
    try {
        return await vectorStore.similaritySearch(
            query, // langchain automatically embeds the query using the configured embeddings instance
            6,
            {
                namespace : userId, // per user memory isolation
                // includeMetadata: true,
            },
        );
    }catch (e) {
        console.log(e)
        throw e;
    }
}


export const deleteAllVectors = async (userId) => {
    try {
        await vectorStore.delete({namespace: userId})
    } catch (e) {
        console.log(e)
        throw e;
    }
}

export const deleteVector = async (userId, vectorId) => {
    try {
        await vectorStore.delete({
            namespace: userId,
            ids:[vectorId],
        })
    } catch (e) {
        console.log(e)
        throw e;
    }
}


export const updateVector = async (userId, data) => {
    try {
        const index = pineconeIndex.namespace(userId);

        await index.update({
            id: data.vectorId,
            metadata: {
                lastAccessed: Date.now(),
                importance: data.updatedImportance,
                accessCount: data.accessCount,
            },
        });
    } catch (e) {
        console.error(e);
        throw e;
    }
};
