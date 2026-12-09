import Booking from './BookingModel.js';
import Flight from './FlightModel.js';
import User from './UserModel.js';

Flight.hasMany(Booking, {
  foreignKey: 'flightId',
  as: 'bookings',
  onUpdate: 'CASCADE',
  onDelete: 'RESTRICT',
});
Booking.belongsTo(Flight, {
  foreignKey: 'flightId',
  as: 'flight',
  onUpdate: 'CASCADE',
  onDelete: 'RESTRICT',
});
User.hasMany(Booking, {
  foreignKey: 'userId',
  as: 'bookings',
  onUpdate: 'CASCADE',
  onDelete: 'RESTRICT',
});
Booking.belongsTo(User, {
  foreignKey: 'userId',
  as: 'passenger',
  onUpdate: 'CASCADE',
  onDelete: 'RESTRICT',
});

export { Booking, Flight, User };
