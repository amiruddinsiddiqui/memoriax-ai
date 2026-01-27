import { LLM } from "../config/gemini.js";
import { finalPrompt } from "../utils/prompt.util.js";

export const generateAIResponse = async (vectorMemText, query, factsOfUser) => {
    try {
        return await LLM.generateContent(finalPrompt(vectorMemText, query, factsOfUser))
    } catch (e) {
        console.log(e)
    }
}