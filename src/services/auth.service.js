import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../prisma/client.js';

export default {
  async register({ name, email, password }) {
    // lógica
  },

  async login({ email, password }) {
    // lógica
  }
};