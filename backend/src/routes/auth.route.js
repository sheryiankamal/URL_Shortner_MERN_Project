import express from 'express';
const router = express.Router();

import { register_user, logout_user, login_user, get_curr_user } from '../controller/auth.controller.js';
import { authMiddleWare } from '../middleware/auth.middleware.js'

router.post('/register',register_user);
router.post('/login',login_user);
router.get('/logout',logout_user);

router.get('/me',authMiddleWare,get_curr_user)

export default router;