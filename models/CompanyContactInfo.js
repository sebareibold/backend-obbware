const mongoose = require('mongoose');

const companyContactInfoSchema = new mongoose.Schema({
  email: {
    type: String,
    match: [/.+@.+\..+/, 'Please enter a valid email address'],
    trim: true,
    lowercase: true,
  },
  phone: {
    type: String,
    trim: true,
  },
  address: {
    type: String,
    trim: true,
  },
  whatsapp: {
    type: String,
    trim: true,
  },
  linkedin: {
    type: String,
    trim: true,
  },
  instagram: {
    type: String,
    trim: true,
  },
  facebook: {
    type: String,
    trim: true,
  },
}, {
  timestamps: true,
});

// Middleware para asegurar que solo exista un documento
companyContactInfoSchema.pre('save', async function(next) {
  if (this.isNew) {
    const count = await mongoose.models.CompanyContactInfo.countDocuments();
    if (count > 0) {
      return next(new Error('Only one CompanyContactInfo document is allowed. Use PUT to update.'));
    }
  }
  next();
});

const CompanyContactInfo = mongoose.model('CompanyContactInfo', companyContactInfoSchema);

module.exports = CompanyContactInfo;
