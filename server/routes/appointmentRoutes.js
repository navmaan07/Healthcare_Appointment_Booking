import express from 'express';
import { bookAppointment, getMyAppointments, getDoctorAppointments, updateAppointmentStatus } from '../controllers/appointmentController.js';
import { protect, doctorOnly } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, bookAppointment);
router.get('/my-appointments', protect, getMyAppointments);
router.get('/doctor-appointments', protect, doctorOnly, getDoctorAppointments);
router.put('/:id/status', protect, doctorOnly, updateAppointmentStatus);

export default router;
