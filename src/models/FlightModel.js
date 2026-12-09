import { sequelize } from '../config/DBConnect.js';
import { DataTypes } from 'sequelize';

const FlightModel = sequelize.define(
  'Flight',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    flightNumber: {
      type: DataTypes.STRING(20),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    origin: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    destination: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
      },
    },
    departure: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    arrival: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        isAfterDeparture(value) {
          if (this.departure && new Date(value) <= new Date(this.departure)) {
            throw new Error('Arrival must be after departure');
          }
        },
      },
    },
    totalSeats: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        isInt: true,
      },
    },
    availableSeats: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
        isInt: true,
        notMoreThanTotalSeats(value) {
          if (this.totalSeats !== undefined && value > this.totalSeats) {
            throw new Error('Available seats cannot exceed total seats');
          }
        },
      },
    },
    fare: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: null,
    },
  },
  {
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    paranoid: true,
    underscored: true,
    indexes: [
      { unique: true, fields: ['flight_number', 'departure'] },
      { fields: ['origin', 'destination', 'departure'] },
    ],
  }
);



export default FlightModel;
