import { sequelize } from '../config/DBConnect.js';
import { DataTypes } from 's'

const FlightModel = sequelize.define(
  'Flight',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    flightNumber: {
      type: DataTypes.STRING,
      allowNull: false
    },
    departure: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    arrival: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    deletedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      default: null
    },
  },
  {
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    paranoid: true,
    underscored: true,
  }
);

export default FlightModel;
