import express from 'express';
import { registerUser, registerDoctor, authUser } from '../controllers/authController.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/register-doctor', registerDoctor);
router.post('/login', authUser);

export default router;
