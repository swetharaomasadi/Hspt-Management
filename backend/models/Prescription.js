const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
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
  appointment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    required: true
  },
  medications: [{
    name: {
      type: String,
      required: true
    },
    dosage: {
      type: String,
      required: true
    },
    frequency: {
      type: String,
      required: true
    },
    duration: {
      type: String,
      required: true
    },
    instructions: String
  }],
  diagnosis: {
    type: String,
    required: true
  },
  notes: String,
  validUntil: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

// Create index for quick lookup of prescriptions
prescriptionSchema.index({ patient: 1, doctor: 1, appointment: 1 });

module.exports = mongoose.model('Prescription', prescriptionSchema);