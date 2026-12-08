import { sequelize } from '../config/DBConnect.js';
import { DataTypes } from 'sequelize';

const BookingModel = sequelize.define(
  'Booking',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    flightId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Flights',
        key: 'id'
      },
    },
    status: {
      type: DataTypes.ENUM(
        'Active', 
        'Pending', 
        'Cancelled', 
        'Timeout', 
        'Completed'
      ),
      allowNull: false,
      defaultValue: 'Pending',
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null
    },
  },
  {
    timestampes: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    paranoid: true,
    underscored: true,
  }
);

export default BookingModel;