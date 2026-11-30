require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const quoteRouter = require('./routes/quote');

const app  = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET', 'POST'],
}));
app.use(express.json());

// ── Rutas ───────────────────────────────────────────────
app.get('/', (_req, res) => res.json({ status: 'ok', service: 'Badson Tattoo API' }));
app.use('/api/quote', quoteRouter);

// ── Ruta no encontrada ──────────────────────────────────
app.use((_req, res) => res.status(404).json({ error: 'Ruta no encontrada' }));

// ── Arranque ────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🔥 Badson Tattoo Backend corriendo en http://localhost:${PORT}\n`);
});
