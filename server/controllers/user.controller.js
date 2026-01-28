import { createJwtToken } from "../config/jwt.js";
import User from '../models/user.model.js'
import { userSignupService, userLoginService } from "../services/user.service.js";

export const handleUserSignup = async (req, res) => {
    try {
        const { email, password } = req.body;
        await userSignupService({email, password})
        return res.status(201).json({response:"User created successfully"})
    } catch (e) {
        console.log(e)
        return res.status(400).json({response:"Internal Server Error"})
    }
}

export const handleUserLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userLoginService({ email });

        if (!user) return res.status(401).json({ error: "Invalid credentials" });

        const isMatched = await user.comparePassword(password);
        if (!isMatched) return res.status(401).json({ error: "Invalid credentials" });

        const payload = {
            id: user.id,
            email: user.email
        }

        const token = createJwtToken(payload);
        return res.status(200).json({token:token})
    } catch (e) {
        console.log(e)
        return res.status(500).json({error:"Internal server error"})
    }
}