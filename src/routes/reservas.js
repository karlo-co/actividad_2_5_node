const express = require('express');
const router = express.Router();
const { 
  crearReserva, 
  obtenerReservas,
  obtenerReservasPorLaboratorio,
  obtenerReservasPorFecha
} = require('../controllers/reservasController');

// Rutas
router.post('/reservas', crearReserva);
router.get('/reservas', obtenerReservas);
router.get('/reservas/laboratorio/:id_laboratorio', obtenerReservasPorLaboratorio);
router.get('/reservas/fecha/:fecha', obtenerReservasPorFecha);

module.exports = router;
