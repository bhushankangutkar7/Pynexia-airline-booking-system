import { ValidationError as YupValidationError } from 'yup';
// import mongoose from 'mongoose';
import {
  ValidationError as SequelizeValidationError,
  UniqueConstraintError,
  ForeignKeyConstraintError,
  ExclusionConstraintError,
  OptimisticLockError,
  DatabaseError,
  ConnectionError,
  TimeoutError,
} from 'sequelize';
import sendError from '../utils/SendError.js';

const globalErrorHandler = (err, req, res, next) => {
  const error = err || new Error('Unknown Server Error');

  // // Helper for consistent error responses
  // const sendError = (status, message, errors = undefined) => {
  //   return res.status(status).json({
  //     status,
  //     success: false,
  //     message,
  //     ...(errors !== undefined && { errors }),
  //     data: null,
  //   });
  // };

  // Yup validation errors
  if (error instanceof YupValidationError) {
    console.error('Yup validation error:', error.message);

    const validationErrors = error.inner.length
      ? error.inner
      : [error];

    return sendError(
      res,
      400,
      'Bad Request! Request validation failed',
      validationErrors.map((item) => ({
        field: item.path,
        message: item.message,
      }))
    );
  }

  // Sequelize unique constraint error
  if (error instanceof UniqueConstraintError) {
    console.error('Sequelize unique constraint error:', error.message);

    return sendError(
      res,      
      409,
      'Duplicate record',
      error.errors.map((item) => ({
        field: item.path,
        message: item.message,
      }))
    );
  }

  // Sequelize validation errors
  if (error instanceof SequelizeValidationError) {
    console.error('Sequelize validation error:', error.message);

    return sendError(
      res,      
      400,
      'Bad Request! Sequelize validation failed',
      error.errors.map((item) => ({
        field: item.path,
        message: item.message,
      }))
    );
  }

  // Sequelize foreign key constraint errors
  if (error instanceof ForeignKeyConstraintError) {
    console.error('Sequelize foreign key error:', error.message);

    return sendError(
      res,
      409,
      'Foreign key constraint violation'
    );
  }

  // Sequelize exclusion constraint errors
  if (error instanceof ExclusionConstraintError) {
    console.error('Sequelize exclusion constraint error:', error.message);

    return sendError(
      res,
      409,
      'Database constraint violation'
    );
  }

  // Sequelize optimistic locking errors
  if (error instanceof OptimisticLockError) {
    console.error('Sequelize optimistic lock error:', error.message);

    return sendError(
      res,
      409,
      'Record was modified by another operation. Please try again.'
    );
  }

  // Sequelize timeout errors
  if (error instanceof TimeoutError) {
    console.error('Sequelize timeout error:', error.message);

    return sendError(
      res,
      503,
      'Database operation timed out'
    );
  }

  // Sequelize connection errors
  if (error instanceof ConnectionError) {
    console.error('Sequelize connection error:', error.message);

    return sendError(
      res,
      503,
      'Database connection unavailable'
    );
  }

  // Sequelize database errors
  if (error instanceof DatabaseError) {
    console.error('Sequelize database error:', error.message);

    return sendError(
      res,
      500,
      'Database operation failed'
    );
  }

  // // Mongoose validation errors
  // if (error instanceof mongoose.Error.ValidationError) {
  //   console.error('Mongoose validation error:', error.message);

  //   return sendError(
  //     400,
  //     'Bad Request! Mongoose validation failed',
  //     Object.values(error.errors).map((item) => ({
  //       field: item.path,
  //       message: item.message,
  //     }))
  //   );
  // }

  // // MongoDB duplicate key error
  // if (error.code === 11000) {
  //   const field = Object.keys(error.keyValue || {})[0];

  //   console.error('Mongoose duplicate key error:', error.message);

  //   return sendError(
  //     409,
  //     'Duplicate record',
  //     [{
  //       field: field || null,
  //       message: field
  //         ? `${field} already exists`
  //         : 'Duplicate record',
  //     }]
  //   );
  // }

  // // Mongoose cast errors
  // if (error instanceof mongoose.Error.CastError) {
  //   console.error('Mongoose cast error:', error.message);

  //   return sendError(
  //     400,
  //     'Bad Request! Invalid data format'
  //   );
  // }

  // JWT errors
  if (
    error.name === 'JsonWebTokenError' ||
    error.name === 'TokenExpiredError' ||
    error.name === 'NotBeforeError'
  ) {
    console.error('JWT error:', error.message);

    return sendError(
      res,
      401,
      'Unauthorized! Invalid or expired authentication token'
    );
  }

  // Bcrypt errors
  if (
    error.name === 'Error' &&
    /bcrypt/i.test(error.stack || '')
  ) {
    console.error('Bcrypt error:', error.message);

    return sendError(
      res,
      500,
      'Internal Server Error'
    );
  }

  // Generic errors
  console.error('Unhandled error:', error);

  const statusCode = Number.isInteger(error.statusCode) &&
    error.statusCode >= 400 &&
    error.statusCode <= 599
      ? error.statusCode
      : 500;

  return sendError(
    res,
    statusCode,
    statusCode < 500
      ? error.message
      : 'Internal Server Error'
  );
};

export default globalErrorHandler;
