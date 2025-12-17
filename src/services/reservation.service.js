import prisma from '../prisma/client.js';

export default {
  async crearReserva(data) {
    return prisma.reserva.create({
      data
    });
  },

  async obtenerReservas() {
    return prisma.reserva.findMany();
  }
};
