import { Router } from 'express';
import {handleUserFact} from "../controllers/userfact.controller.js";


const router = Router();

router.get('/', handleUserFact);

export default router