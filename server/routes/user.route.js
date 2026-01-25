import { Router } from 'express';
import { createJwtToken } from "../config/jwt.js";
import User from '../models/user.model.js'
const router = Router();

router.post('/signup', async (req, res) => {
    try {
        const { email, password } = req.body;
        await User.create({email, password});
        return res.status(201).json({response:"User created successfully"})
    } catch (e) {
        console.log(e)
        if (e.code === 11000) {
            return res.status(400).json({ error: "Email already registered" });
        }
        return res.status(400).json({response:"Internal Server Error"})
    }
})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({email});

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
})

export default router;