import app from './app.js';
import {db} from "@project/shared/db"
import {config} from "dotenv";
import { initRabbit } from "./producer/rabbit.js";
import './crons/memDecay.cron.js';

config();
db();
await initRabbit()

const port = process.env.PORT || 3000;
app.listen(port, ()=>{console.log('server is running on PORT:', port)});