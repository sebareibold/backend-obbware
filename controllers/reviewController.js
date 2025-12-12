const Review = require('../models/Review');
const Joi = require('joi');

// Esquema de validación para la reseña
const reviewSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'string.empty': 'Name is required',
    'any.required': 'Name is required'
  }),
  company: Joi.string().trim().allow(''), // Empresa puede ser opcional
  message: Joi.string().trim().required().messages({
    'string.empty': 'Message is required',
    'any.required': 'Message is required'
  }),
  stars: Joi.number().integer().min(1).max(5).required().messages({
    'number.base': 'Stars must be a number',
    'number.integer': 'Stars must be an integer',
    'number.min': 'Stars must be at least 1',
    'number.max': 'Stars cannot exceed 5',
    'any.required': 'Stars rating is required'
  }),
});

// @desc    Get all reviews
// @route   GET /api/reviews
// @access  Public
const getReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({});
    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single review by ID
// @route   GET /api/reviews/:id
// @access  Public
const getReviewById = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) {
      res.status(404);
      throw new Error('Review not found');
    }
    res.status(200).json({
      success: true,
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new review
// @route   POST /api/reviews
// @access  Public (or protected if you want to control who can add reviews)
const createReview = async (req, res, next) => {
  try {
    const { error, value } = reviewSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const review = await Review.create(value);
    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private (or protected)
const updateReview = async (req, res, next) => {
  try {
    const { error, value } = reviewSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const review = await Review.findByIdAndUpdate(req.params.id, value, {
      new: true,
      runValidators: true,
    });

    if (!review) {
      res.status(404);
      throw new Error('Review not found');
    }

    res.status(200).json({
      success: true,
      message: 'Review updated successfully',
      data: review,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private (or protected)
const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      res.status(404);
      throw new Error('Review not found');
    }

    res.status(200).json({
      success: true,
      message: 'Review deleted successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview,
};
