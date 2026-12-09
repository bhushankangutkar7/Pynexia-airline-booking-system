import { sequelize } from '../config/DBConnect.js';
import { DataTypes } from 'sequelize';

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'User First name is required',
        },
        len: {
          args: [2, 50],
          msg: 'User First name must be between 2 and 50 characters',
        },
        is : {
          args: /^[a-zA-Z]+$/,
          msg: 'User First name must contain only letters',
        }
      }
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'User Last name is required'
        },
        len: {
          args: [2, 50],
          msg: 'User Last name must be between 2 and 50 characters',
        },
        is: {
          args: /^[a-zA-Z]+$/,
          msg: 'User Last name must contain only letters',
        },
      },
    },
    age: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'User Age is required',
        },
        min: {
          args: [1],
          msg: 'User Age must be atleast 1 year',
        },
        max: {
          args: [130],
          msg: 'User Age must not exceed 130 years',
        }

      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: {
          msg: 'User Email Id id required',
        },
        isEmail: {
          msg: 'Please enter a valid User Email Id',
        },
      },
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'User Password is required',
        },
      }
    },
    role: {
      type: DataTypes.ENUM(
        'ADMIN',
        'USER'
      ),
      allowNull: false,
      defaultValue: 'USER'
    },
    isActive: {
      type: DataTypes.ENUM(
        'ACTIVE',
        'INACTIVE'
      ),
      allowNull: false,
      defaultValue: 'ACTIVE'      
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

export default User;