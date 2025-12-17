import { Router } from 'express';
import {
    crearReserva,
    obtenerReservas
} from '../controllers/reservation.controller.js';

const router = Router();

router.post('/', crearReserva);
router.get('/', obtenerReservas);

export default router;