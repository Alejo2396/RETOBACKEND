
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import reservationRoutes from './routes/reservation.routes.js';

const app = express();

app.use(cors()); // 🔥 PERMITE CONEXIÓN DESDE REACT
app.use(express.json()); // 🔥 PERMITE JSON

app.use('/auth', authRoutes);
app.use('/reservas', reservationRoutes);

app.listen(3000, () => {
    console.log('Servidor backend corriendo en http://localhost:3000');
});