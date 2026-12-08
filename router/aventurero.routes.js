import { Router } from 'express';
import {
  obtenerAventureros,
  obtenerAventureroPorId,
  crearAventurero,
  actualizarAventurero,
  eliminarAventurero
} from '../controller/aventurero.controller.js';

const router = Router();

router.get('/', obtenerAventureros);
router.get('/:id', obtenerAventureroPorId);
router.post('/', crearAventurero);
router.put('/:id', actualizarAventurero);
router.delete('/:id', eliminarAventurero);

export default router;