// server.js – Punto de entrada del backend
require('dotenv').config();
const express          = require('express');
const cors             = require('cors');
const distritoRoutes   = require('./src/routes/distritoRoutes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares ──────────────────────────────────────────────────────────
app.use(cors());                          // Permite peticiones del frontend (Vite)
app.use(express.json());                  // Parsear body JSON
app.use(express.urlencoded({ extended: true }));

// ── Rutas ────────────────────────────────────────────────────────────────
app.use('/api/distritos', distritoRoutes);

// Ruta raíz de verificación
app.get('/', (_req, res) => {
  res.json({ status: 'ok', message: 'API Distritos corriendo 🚀' });
});

// Manejo de rutas no encontradas
app.use((_req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada.' });
});

// ── Arrancar servidor ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅  Backend escuchando en http://localhost:${PORT}`);
});
