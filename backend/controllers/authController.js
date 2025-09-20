const jwt = require('jsonwebtoken');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new patient
// @route   POST /api/auth/register/patient
// @access  Public
const registerPatient = async (req, res) => {
  try {
    const { name, email, password, age, gender, phone, medicalHistory } = req.body;

    // Check if patient exists
    const patientExists = await Patient.findOne({ email });
    if (patientExists) {
      return res.status(400).json({ message: 'Patient already exists' });
    }

    // Create patient
    const patient = await Patient.create({
      name,
      email,
      password,
      age,
      gender,
      phone,
      medicalHistory
    });

    if (patient) {
      res.status(201).json({
        _id: patient._id,
        name: patient.name,
        email: patient.email,
        token: generateToken(patient._id),
        userType: 'patient'
      });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid patient data' });
  }
};

// @desc    Register a new doctor
// @route   POST /api/auth/register/doctor
// @access  Public
const registerDoctor = async (req, res) => {
  try {
    const { name, email, password, specialization, experience, phone, consultationFee } = req.body;

    // Check if doctor exists
    const doctorExists = await Doctor.findOne({ email });
    if (doctorExists) {
      return res.status(400).json({ message: 'Doctor already exists' });
    }

    // Create doctor
    const doctor = await Doctor.create({
      name,
      email,
      password,
      specialization,
      experience,
      phone,
      consultationFee
    });

    if (doctor) {
      res.status(201).json({
        _id: doctor._id,
        name: doctor.name,
        email: doctor.email,
        token: generateToken(doctor._id),
        userType: 'doctor'
      });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid doctor data' });
  }
};

// @desc    Login user (patient or doctor)
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    // Check user type and get appropriate model
    const Model = userType === 'doctor' ? Doctor : Patient;
    
    // Find user
    const user = await Model.findOne({ email }).select('+password');
    
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
        userType
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Invalid credentials' });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  res.json(req.user);
};

module.exports = {
  registerPatient,
  registerDoctor,
  login,
  getMe
};