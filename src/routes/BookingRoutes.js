import express from 'express';
import validateRequest from '../middleware/ValidateRequest.js';
import { isUser } from '../middleware/Authenticate.js';
import {
  cancelBooking,
  createBooking,
  getBooking,
  getBookings,
} from '../controllers/BookingController.js';
import {
  bookingSchema,
  idParamSchema,
} from '../validators/Schema.js';

const bookingRoutes = express.Router();

bookingRoutes.use(isUser);
bookingRoutes.post('/', validateRequest(bookingSchema), createBooking);
bookingRoutes.get('/', getBookings);
bookingRoutes.get('/:id', validateRequest(idParamSchema, 'params'), getBooking);
bookingRoutes.patch('/:id/cancel', validateRequest(idParamSchema, 'params'), cancelBooking);

export default bookingRoutes;
