import express from 'express';
const router = express.Router();
import { getAllUserUrls} from '../controller/user.controller.js';
import { authMiddleWare } from '../middleware/auth.middleware.js'

router.get('/urls',authMiddleWare,getAllUserUrls);

export default router;