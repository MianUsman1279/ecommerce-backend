import express, { Router } from 'express';

import { adminLogin } from '../controllers/adminController.js';

// const router = express.Router();
const router=Router();

router.post('/admin-login', adminLogin);


export default router;
