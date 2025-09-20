const Patient = require('../models/Patient');

// @desc    Get patient profile
// @route   GET /api/patients/:id
// @access  Private
const getPatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)
      .select('-password')
      .populate('appointments');
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check if the requesting user is the patient
    if (patient._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    res.json(patient);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update patient medical record
// @route   PUT /api/patients/:id
// @access  Private
const updatePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check if the requesting user is the patient
    if (patient._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, age, gender, phone, medicalHistory } = req.body;

    patient.name = name || patient.name;
    patient.age = age || patient.age;
    patient.gender = gender || patient.gender;
    patient.phone = phone || patient.phone;
    patient.medicalHistory = medicalHistory || patient.medicalHistory;

    const updatedPatient = await patient.save();
    res.json(updatedPatient);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Delete patient profile
// @route   DELETE /api/patients/:id
// @access  Private
const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient not found' });
    }

    // Check if the requesting user is the patient
    if (patient._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await patient.deleteOne();
    res.json({ message: 'Patient removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getPatientProfile,
  updatePatient,
  deletePatient
};