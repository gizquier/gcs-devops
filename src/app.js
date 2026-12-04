const express = require('express');
const { validarProducto } = require('./producto');
const { manejadorErrores } = require('./errores');

function createApp() {
  const app = express();
  const productos = [];
  let siguienteId = 1;

  app.use((req, res, next) => {
    if (req.method === 'POST' && !req.is('application/json')) {
      return res.status(415).json({
        error: { codigo: 'TIPO_NO_SOPORTADO', mensaje: 'Se requiere Content-Type: application/json' }
      });
    }
    return next();
  });

  app.use(express.json({ limit: '16kb', strict: true }));

  app.get('/health', (req, res) => {
    res.status(200).json({
      estado: 'ok',
      revision: process.env.BUILD_SHA || 'local'
    });
  });

  app.get('/productos', (req, res) => {
    res.status(200).json(productos);
  });

  app.post('/productos', (req, res, next) => {
    try {
      const valido = validarProducto(req.body);
      const nuevo = {
        id: siguienteId++,
        nombre: valido.nombre,
        stock: valido.stock
      };
      productos.push(nuevo);
      return res.status(201).json(nuevo);
    } catch (err) {
      return next(err);
    }
  });

  app.use((req, res) => {
    res.status(404).json({
      error: { codigo: 'NO_ENCONTRADO', mensaje: 'Ruta no encontrada' }
    });
  });

  app.use(manejadorErrores);
  return app;
}

module.exports = { createApp };
