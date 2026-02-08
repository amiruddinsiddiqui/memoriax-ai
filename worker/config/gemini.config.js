import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import {config} from "dotenv";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.resolve(__dirname, '../../server/.env') });

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

const memorySchema = {
    type: SchemaType.OBJECT,
    properties: {
        actions: {
            type: SchemaType.ARRAY,
            items: {
                type: SchemaType.OBJECT,
                properties: {
                    action: { type: SchemaType.STRING, enum: ["UPDATE", "INSERT", "DELETE", "NONE"] },
                    factId: { type: SchemaType.STRING },
                    newValue: { type: SchemaType.STRING },
                    category: { type: SchemaType.STRING, enum: ["preference", "habit", "bio", "work", "other"] }
                },
                required: ["action", "newValue", "category"]
            }
        }
    }
};

export const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json", responseSchema: memorySchema }
});