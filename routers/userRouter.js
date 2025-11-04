import express, { Router } from 'express';

import { registerUser, loginUser } from '../controllers/userController.js';

// const router = express.Router();
const router=Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

export default router;
