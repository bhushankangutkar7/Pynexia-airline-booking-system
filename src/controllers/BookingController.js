import { BookingModel, FlightModel, UserModel } from '../models/index.js';
import httpError from '../utils/HttpError.js';
import { sequelize } from '../config/DBConnect.js';
import sendResponse from '../utils/SendResponse.js';

const passengerInclude = {
  model: UserModel,
  as: 'passenger',
  attributes: ['id', 'firstName', 'lastName', 'age', 'email'],
};

export const createBooking = async (req, res, next) => {
  try {
    const booking = await sequelize.transaction(async (transaction) => {
      const { flightId, seatCount } = req.validatedBody;
      const flight = await FlightModel.findByPk(flightId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!flight) throw httpError(404, 'Flight not found');
      if (new Date(flight.departure) <= new Date()) {
        throw httpError(409, 'Bookings are not available for flights that have departed');
      }
      if (flight.availableSeats < seatCount) {
        throw httpError(409, 'Not enough seats are available');
      }

      await flight.update(
        { availableSeats: flight.availableSeats - seatCount },
        { transaction }
      );

      return BookingModel.create(
        { flightId, userId: req.user.id, seatCount, status: 'Active' },
        { transaction }
      );
    });

    const bookingWithFlight = await BookingModel.findByPk(booking.id, {
      include: [
        { model: FlightModel, as: 'flight' },
        passengerInclude,
      ],
    });
    return sendResponse(res, 201, 'Booking created successfully', bookingWithFlight);
  } catch (error) {
    return next(error);
  }
};

export const getBookings = async (req, res, next) => {
  try {
    const bookings = await BookingModel.findAll({
      where: { userId: req.user.id },
      include: [
        { model: FlightModel, as: 'flight' },
        passengerInclude,
      ],
      order: [['createdAt', 'DESC']],
    });

    return sendResponse(res, 200, 'Bookings retrieved successfully', bookings);
  } catch (error) {
    return next(error);
  }
};

export const getBooking = async (req, res, next) => {
  try {
    const booking = await BookingModel.findOne({
      where: { id: req.validatedParams.id, userId: req.user.id },
      include: [
        { model: FlightModel, as: 'flight' },
        passengerInclude,
      ],
    });
    if (!booking) throw httpError(404, 'Booking not found');

    return sendResponse(res, 200, 'Booking retrieved successfully', booking);
  } catch (error) {
    return next(error);
  }
};

export const cancelBooking = async (req, res, next) => {
  try {
    const booking = await sequelize.transaction(async (transaction) => {
      const currentBooking = await BookingModel.findOne({
        where: { id: req.validatedParams.id, userId: req.user.id },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (!currentBooking) throw httpError(404, 'Booking not found');
      if (currentBooking.status !== 'Active') {
        throw httpError(409, 'Only active bookings can be cancelled');
      }

      const flight = await FlightModel.findByPk(currentBooking.flightId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!flight) throw httpError(409, 'The booked flight no longer exists');
      if (new Date(flight.departure) <= new Date()) {
        throw httpError(409, 'Bookings cannot be cancelled after the flight has departed');
      }

      const availableSeats = flight.availableSeats + currentBooking.seatCount;
      if (availableSeats > flight.totalSeats) {
        throw httpError(409, 'Seat inventory is inconsistent; cancellation was not applied');
      }

      await flight.update({ availableSeats }, { transaction });
      await currentBooking.update({ status: 'Cancelled' }, { transaction });
      return currentBooking;
    });

    return sendResponse(res, 200, 'Booking cancelled successfully', booking);
  } catch (error) {
    return next(error);
  }
};
