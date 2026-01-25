import express from 'express';
import {jwtAuth} from "./middlewares/jwtMiddleware.js";

import userRoute from "./routes/user.route.js";
import queryRoute from "./routes/query.route.js";


const app = express();
app.use(express.json());

app.use('/user', userRoute);
app.use('/api/ask', jwtAuth, queryRoute);

export default app;