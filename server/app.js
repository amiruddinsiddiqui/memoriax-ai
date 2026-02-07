import express from 'express';
import {jwtAuth} from "./middlewares/jwtMiddleware.js";
import { logging } from "./middlewares/logger.middleware.js";

import { CORS } from './config/cors.js'

import userRoute from "./routes/user.route.js";
import queryRoute from "./routes/query.route.js";
import userfactRoute from "./routes/userfact.route.js";


const app = express();

app.use(CORS);

app.use(express.json());
app.use(logging);

app.use('/user', userRoute);
app.use('/api/chat', jwtAuth, queryRoute);
app.use('/api/facts', jwtAuth, userfactRoute);

export default app;