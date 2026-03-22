import { Router } from 'express';
import {
  listarUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} from '../controllers/controller.usuario.js';

import { verificarToken } from '../middleware/auth.middleware.js';

const router = Router();

// Las rutas se agregarán en los siguientes pasos
router.get('/usuarios', listarUsuarios);
router.get('/usuarios/:id', obtenerUsuario);
router.post('/usuarios', crearUsuario);
router.put('/usuarios/:id', actualizarUsuario);
router.delete('/usuarios/:id', eliminarUsuario);
router.delete('/usuarios/:id', verificarToken, eliminarUsuario);

export default router;