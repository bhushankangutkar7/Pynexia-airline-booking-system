import express from 'express';
import authRoutes from './AuthRoutes.js';
import bookingRoutes from './BookingRoutes.js';
import flightRoutes from './FlightRoutes.js';

const apiRoutes = express.Router();

apiRoutes.use('/auth', authRoutes);
apiRoutes.use('/flights', flightRoutes);
apiRoutes.use('/bookings', bookingRoutes);

export default apiRoutes;