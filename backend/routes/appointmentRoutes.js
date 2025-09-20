const express = require('express');
const router = express.Router();
const {
  createAppointment,
  getAppointmentById,
  updateAppointment,
  cancelAppointment,
  getMyAppointments
} = require('../controllers/appointmentController');
const { protect, patientOnly } = require('../middleware/auth');

router.route('/')
  .post(protect, patientOnly, createAppointment);

router.get('/my-appointments', protect, getMyAppointments);

router.route('/:id')
  .get(protect, getAppointmentById)
  .put(protect, updateAppointment)
  .delete(protect, cancelAppointment);

module.exports = router;