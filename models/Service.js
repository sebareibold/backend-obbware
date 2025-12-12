const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Service title is required'],
    unique: true,
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Service description is required'],
    trim: true,
  },
  bullets: {
    type: [String], // Array de Strings
    default: [],
  },
  icon: {
    type: String, // Por ejemplo, un nombre de clase de icono o URL
    trim: true,
  },
}, {
  timestamps: true,
});

const Service = mongoose.model('Service', serviceSchema);

module.exports = Service;
