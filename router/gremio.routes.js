import { Router } from 'express';
import {
  obtenerGremios,
  obtenerGremioPorId,
  crearGremio,
  actualizarGremio,
  eliminarGremio
} from '../controller/gremio.controller.js';

const router = Router();

router.get('/', obtenerGremios);
router.get('/:id', obtenerGremioPorId);
router.post('/', crearGremio);
router.put('/:id', actualizarGremio);
router.delete('/:id', eliminarGremio);

export default router;