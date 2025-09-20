const express = require('express');
const router = express.Router();
const {
  createPrescription,
  getPatientPrescriptions,
  getPrescriptionById
} = require('../controllers/prescriptionController');
const { protect, doctorOnly } = require('../middleware/auth');

router.post('/', protect, doctorOnly, createPrescription);
router.get('/:patientId', protect, getPatientPrescriptions);
router.get('/detail/:id', protect, getPrescriptionById);

module.exports = router;