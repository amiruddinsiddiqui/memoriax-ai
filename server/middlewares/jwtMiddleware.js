import { verifyJwtToken } from "../config/jwt.js";

export const jwtAuth = (req, res, next) => {
    try {
        const authorizationHeader = req.headers['authorization'];
        if (!authorizationHeader || !authorizationHeader.startsWith("Bearer")){
            return res.status(401).json({error: "unauthorized"});
        }
        const token = authorizationHeader.split("Bearer ")[1];
        if (!token){
            return res.status(401).json({error: "unauthorized"});
        }
        const decoded = verifyJwtToken(token);
        req.user = decoded;
        next();
    } catch (e) {
        next(e);
    }
}