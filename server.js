require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const { applySecurityMiddleware } = require('./middleware/security');
const errorHandler = require('./middleware/errorHandler');

// Importar rutas
const contactRoutes = require('./routes/contact');
const serviceRoutes = require('./routes/services');
const reviewRoutes = require('./routes/reviews');
const companyInfoRoutes = require('./routes/companyInfo');

const app = express();

// Conectar a la base de datos
connectDB();

// Middleware de seguridad (CORS, Helmet)
applySecurityMiddleware(app);

// Middleware para parsear JSON
app.use(express.json());

// Rutas de la API
app.use('/api/contact', contactRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/company-info', companyInfoRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Software Company Backend API!' });
});

// Middleware de manejo de errores
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
