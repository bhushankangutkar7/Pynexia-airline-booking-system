import { Op } from 'sequelize';
import httpError from '../utils/HttpError.js';
import { FlightModel } from '../models/index.js';
import sendResponse from '../utils/SendResponse.js';

export const searchFlights = async (req, res, next) => {
  try {
    const { origin, destination, departureDate, passengers } = req.validatedQuery;
    const now = new Date();
    const where = {
      departure: { [Op.gte]: now },
      availableSeats: { [Op.gte]: passengers },
    };

    if (origin) where.origin = origin;
    if (destination) where.destination = destination;
    if (departureDate) {
      const start = new Date(`${departureDate}T00:00:00.000Z`);
      const end = new Date(start);
      end.setUTCDate(end.getUTCDate() + 1);
      where.departure = { [Op.gte]: start > now ? start : now, [Op.lt]: end };
    }

    const flights = await FlightModel.findAll({
      where,
      order: [['departure', 'ASC']],
    });

    return sendResponse(res, 200, 'Flights retrieved successfully', flights);
  } catch (error) {
    return next(error);
  }
};

export const getFlight = async (req, res, next) => {
  try {
    const flight = await FlightModel.findByPk(req.validatedParams.id);
    if (!flight) throw httpError(404, 'Flight not found');

    return sendResponse(res, 200, 'Flight retrieved successfully', flight);
  } catch (error) {
    return next(error);
  }
};

export const createFlight = async (req, res, next) => {
  try {
    const flight = await FlightModel.create({
      ...req.validatedBody,
      availableSeats: req.validatedBody.availableSeats ?? req.validatedBody.totalSeats,
    });

    return sendResponse(res, 201, 'Flight created successfully', flight);
  } catch (error) {
    return next(error);
  }
};
