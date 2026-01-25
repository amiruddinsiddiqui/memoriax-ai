import jwt from 'jsonwebtoken';
import {config} from "dotenv";
config();

export const createJwtToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET_KEY, {expiresIn: '1d'});
}

export const verifyJwtToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET_KEY);
}