const jwt = require('jsonwebtoken');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Check if user is a doctor or patient
      let user = await Doctor.findById(decoded.id).select('-password');
      if (!user) {
        user = await Patient.findById(decoded.id).select('-password');
      }

      if (!user) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      // Add user and role to request
      req.user = user;
      req.userType = user.constructor.modelName.toLowerCase();
      next();
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Middleware to check if user is a doctor
const doctorOnly = (req, res, next) => {
  if (req.userType !== 'doctor') {
    return res.status(403).json({ message: 'Access denied. Doctors only.' });
  }
  next();
};

// Middleware to check if user is a patient
const patientOnly = (req, res, next) => {
  if (req.userType !== 'patient') {
    return res.status(403).json({ message: 'Access denied. Patients only.' });
  }
  next();
};

module.exports = { protect, doctorOnly, patientOnly };