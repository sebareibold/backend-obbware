const ContactMessage = require('../models/ContactMessage');
const { sendContactNotificationEmail } = require('../utils/emailService');
const Joi = require('joi');

// Esquema de validación para el formulario de contacto
const contactSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    'string.empty': 'Name is required',
    'any.required': 'Name is required'
  }),
  email: Joi.string().email().trim().required().messages({
    'string.empty': 'Email is required',
    'string.email': 'Please enter a valid email address',
    'any.required': 'Email is required'
  }),
  message: Joi.string().trim().required().messages({
    'string.empty': 'Message is required',
    'any.required': 'Message is required'
  }),
});

// @desc    Submit a contact message
// @route   POST /api/contact
// @access  Public
const submitContactMessage = async (req, res, next) => {
  try {
    // Validar los datos de entrada
    const { error, value } = contactSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    const { name, email, message } = value;

    // Guardar el mensaje en la base de datos
    const newContactMessage = await ContactMessage.create({
      name,
      email,
      message,
    });

    // Enviar notificación por email
    await sendContactNotificationEmail(name, email, message);

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully!',
      data: newContactMessage,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitContactMessage,
};
