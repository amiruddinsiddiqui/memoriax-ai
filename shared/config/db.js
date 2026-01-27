import mongoose from "mongoose";
import {config} from "dotenv";
config();

export default async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (e) {
        console.log("mongoDB connection failed:",e);
    }
}
