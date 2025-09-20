const Prescription = require('../models/Prescription');
const Appointment = require('../models/Appointment');

// @desc    Create new prescription
// @route   POST /api/prescriptions
// @access  Private (Doctor only)
const createPrescription = async (req, res) => {
  try {
    const {
      patientId,
      appointmentId,
      medications,
      diagnosis,
      notes,
      validUntil
    } = req.body;

    // Check if appointment exists
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Verify doctor is the one who had the appointment
    if (appointment.doctor.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const prescription = await Prescription.create({
      patient: patientId,
      doctor: req.user._id,
      appointment: appointmentId,
      medications,
      diagnosis,
      notes,
      validUntil
    });

    // Update appointment with prescription reference
    appointment.prescription = prescription._id;
    await appointment.save();

    res.status(201).json(prescription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get patient's prescriptions
// @route   GET /api/prescriptions/:patientId
// @access  Private
const getPatientPrescriptions = async (req, res) => {
  try {
    // Verify access rights (patient can view their own, doctor can view their patients')
    if (
      req.userType === 'patient' && 
      req.params.patientId !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const prescriptions = await Prescription.find({ patient: req.params.patientId })
      .populate('doctor', 'name specialization')
      .populate('appointment', 'appointmentDate')
      .sort('-createdAt');

    res.json(prescriptions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get prescription by ID
// @route   GET /api/prescriptions/detail/:id
// @access  Private
const getPrescriptionById = async (req, res) => {
  try {
    const prescription = await Prescription.findById(req.params.id)
      .populate('doctor', 'name specialization')
      .populate('patient', 'name')
      .populate('appointment', 'appointmentDate');

    if (!prescription) {
      return res.status(404).json({ message: 'Prescription not found' });
    }

    // Check authorization
    if (
      req.userType === 'patient' && 
      prescription.patient._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (
      req.userType === 'doctor' && 
      prescription.doctor._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(prescription);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createPrescription,
  getPatientPrescriptions,
  getPrescriptionById
};