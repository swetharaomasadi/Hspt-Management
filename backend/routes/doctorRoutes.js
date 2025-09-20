const express = require('express');
const router = express.Router();
const {
  getAllDoctors,
  getDoctorById,
  updateDoctor,
  deleteDoctor
} = require('../controllers/doctorController');
const { protect, doctorOnly } = require('../middleware/auth');

router.get('/', getAllDoctors);
router
  .route('/:id')
  .get(protect, getDoctorById)
  .put(protect, doctorOnly, updateDoctor)
  .delete(protect, doctorOnly, deleteDoctor);

module.exports = router;