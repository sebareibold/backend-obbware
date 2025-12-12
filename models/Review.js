const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Reviewer name is required'],
    trim: true,
  },
  company: {
    type: String,
    trim: true,
  },
  message: {
    type: String,
    required: [true, 'Review message is required'],
    trim: true,
  },
  stars: {
    type: Number,
    required: [true, 'Stars rating is required'],
    min: [1, 'Stars must be at least 1'],
    max: [5, 'Stars cannot exceed 5'],
  },
}, {
  timestamps: true,
});

const Review = mongoose.model('Review', reviewSchema);

module.exports = Review;
