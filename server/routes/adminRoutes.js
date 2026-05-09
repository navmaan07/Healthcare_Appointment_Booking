import express from 'express';
import { getDashboardStats, approveDoctor } from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard', protect, admin, getDashboardStats);
router.put('/approve-doctor/:id', protect, admin, approveDoctor);

export default router;
