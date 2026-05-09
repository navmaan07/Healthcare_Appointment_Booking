import express from 'express';
import { getDoctors, getDoctorById, updateAvailability } from '../controllers/doctorController.js';
import { protect, doctorOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getDoctors);
router.get('/:id', getDoctorById);
router.put('/availability', protect, doctorOnly, updateAvailability);

export default router;
