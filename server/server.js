import app from './app.js';
import db from './config/db.js'
import {config} from "dotenv";

config();
db();

const port = process.env.PORT || 3000;
app.listen(port, ()=>{console.log('server is running on PORT:', port)});