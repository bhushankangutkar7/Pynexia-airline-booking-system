import { sequelize } from '../config/DBConnect.js';
import { DataTypes } from 'sequelize';

const Booking = sequelize.define(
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
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'RESTRICT',
    },
    seatCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: 1,
        isInt: true,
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
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt',
    paranoid: true,
    underscored: true,
  }
);

export default Booking;