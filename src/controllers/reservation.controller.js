import reservationService from '../services/reservation.service.js';

export async function crearReserva(req, res) {
  const reserva = await reservationService.crearReserva(req.body);
  res.json(reserva);
}

export async function obtenerReservas(req, res) {
  const reservas = await reservationService.obtenerReservas();
  res.json(reservas);
}