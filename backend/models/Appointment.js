const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  appointmentDate: {
    type: Date,
    required: [true, 'Please add appointment date and time']
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  reason: {
    type: String,
    required: [true, 'Please add reason for appointment']
  },
  prescription: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Prescription'
  },
  notes: {
    type: String
  }
}, {
  timestamps: true
});

// Create index for quick lookup of appointments
appointmentSchema.index({ patient: 1, doctor: 1, appointmentDate: 1 });

module.exports = mongoose.model('Appointment', appointmentSchema);