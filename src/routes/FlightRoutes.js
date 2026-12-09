import express from 'express';
import validateRequest from '../middleware/ValidateRequest.js';
import { isUser,  isAdmin } from '../middleware/Authenticate.js';
import { createFlight, getFlight, searchFlights } from '../controllers/FlightController.js';
import { flightSchema, flightSearchSchema, idParamSchema } from '../validators/Schema.js';

const flightRoutes = express.Router();

flightRoutes.get('/', isUser, validateRequest(flightSearchSchema, 'query'), searchFlights);
flightRoutes.post('/', isAdmin, validateRequest(flightSchema), createFlight);
flightRoutes.get('/:id', isUser, validateRequest(idParamSchema, 'params'), getFlight);

export default flightRoutes;
