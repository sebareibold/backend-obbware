const CompanyContactInfo = require('../models/CompanyContactInfo');
const Joi = require('joi');

// Esquema de validación para la información de contacto de la empresa
const companyInfoSchema = Joi.object({
  email: Joi.string().email().trim().allow(''),
  phone: Joi.string().trim().allow(''),
  address: Joi.string().trim().allow(''),
  whatsapp: Joi.string().trim().allow(''),
  linkedin: Joi.string().trim().allow(''),
  instagram: Joi.string().trim().allow(''),
  facebook: Joi.string().trim().allow(''),
});

// @desc    Get company contact information
// @route   GET /api/company-info
// @access  Public
const getCompanyInfo = async (req, res, next) => {
  try {
    // Busca el único documento de información de contacto
    const companyInfo = await CompanyContactInfo.findOne({});
    if (!companyInfo) {
      // Si no existe, devuelve un objeto vacío o un mensaje indicando que no hay info
      return res.status(200).json({
        success: true,
        message: 'Company contact information not set yet.',
        data: {},
      });
    }
    res.status(200).json({
      success: true,
      data: companyInfo,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update company contact information (or create if not exists)
// @route   PUT /api/company-info
// @access  Private (requires authentication/protection)
const updateCompanyInfo = async (req, res, next) => {
  try {
    const { error, value } = companyInfoSchema.validate(req.body);
    if (error) {
      res.status(400);
      throw new Error(error.details[0].message);
    }

    // Encuentra y actualiza el documento. Si no existe, lo crea (upsert: true).
    // El middleware pre('save') en el modelo CompanyContactInfo se encargará de
    // evitar la creación de múltiples documentos si se intenta un POST directo.
    // Aquí, findOneAndUpdate con upsert: true es la forma correcta de manejar el documento único.
    const companyInfo = await CompanyContactInfo.findOneAndUpdate({}, value, {
      new: true, // Retorna el documento actualizado
      upsert: true, // Crea el documento si no existe
      runValidators: true, // Ejecuta las validaciones del esquema
      setDefaultsOnInsert: true // Aplica valores por defecto si se inserta un nuevo documento
    });

    res.status(200).json({
      success: true,
      message: 'Company contact information updated successfully',
      data: companyInfo,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCompanyInfo,
  updateCompanyInfo,
};
