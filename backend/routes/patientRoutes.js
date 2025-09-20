const express = require('express');
const router = express.Router();
const {
  getPatientProfile,
  updatePatient,
  deletePatient
} = require('../controllers/patientController');
const { protect, patientOnly } = require('../middleware/auth');

router
  .route('/:id')
  .get(protect, getPatientProfile)
  .put(protect, patientOnly, updatePatient)
  .delete(protect, patientOnly, deletePatient);

module.exports = router;