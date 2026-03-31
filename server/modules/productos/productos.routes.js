import express from 'express';
import * as productoController from './productos.controller.js';

const router = express.Router();

router.get('/buscar-por-nombre', productoController.buscarProductoPorNombre);
router.get('/buscar-por-codigo', productoController.buscarProductoPorCodigo);

export default router;