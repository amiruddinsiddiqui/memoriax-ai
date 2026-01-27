import { GoogleGenerativeAI } from "@google/generative-ai";
import { config } from "dotenv";

config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const LLM = genAI.getGenerativeModel({
    model:'gemini-2.5-flash'
})

