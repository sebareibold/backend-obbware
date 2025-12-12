const cors = require('cors');
const helmet = require('helmet');
const corsOptions = require('../config/corsOptions');

const applySecurityMiddleware = (app) => {
  // Helmet para asegurar las cabeceras HTTP
  app.use(helmet());

  // CORS para permitir solicitudes de orígenes específicos
  app.use(cors(corsOptions));
};

module.exports = { applySecurityMiddleware };
