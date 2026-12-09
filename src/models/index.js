import Booking from './BookingModel.js';
import Flight from './FlightModel.js';
import User from './UserModel.js';

Flight.hasMany(Booking, {
  foreignKey: 'flightId',
  as: 'bookings',
});
Booking.belongsTo(Flight, {
  foreignKey: 'flightId',
  as: 'flight',
});
User.hasMany(Booking, {
  foreignKey: 'userId',
  as: 'bookings',
});
Booking.belongsTo(User, {
  foreignKey: 'userId',
  as: 'passenger',
});

export { Booking, Flight, User };
