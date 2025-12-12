const express = require('express');
const {
  getCompanyInfo,
  updateCompanyInfo
} = require('../controllers/companyInfoController');
const router = express.Router();

router.route('/')
  .get(getCompanyInfo)
  .put(updateCompanyInfo); // PUT para actualizar o crear si no existe

module.exports = router;
