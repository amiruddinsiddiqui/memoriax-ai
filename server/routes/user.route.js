import { Router } from 'express';
const router = Router();
import { handleUserSignup, handleUserLogin } from "../controllers/user.controller.js";


router.post('/signup', handleUserSignup);
router.post('/login', handleUserLogin)


export default router;