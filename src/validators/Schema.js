import * as Yup from 'yup';

const email = Yup
  .string()
  .trim()
  .lowercase()
  .email('Invalid email format')
  .min(7, 'Email must be at least 7 characters long')
  .max(100, 'Email must be less than 100 characters long')
  .required('Email is required');

const password = Yup
  .string()
  .min(6, 'Password must be at least 6 characters long')
  .max(100, 'Password must be less than 100 characters long')
  .required('Password is required')
  .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .matches(/[0-9]/, 'Password must contain at least one number')
  .matches(/[@$!%*?&]/, 'Password must contain at least one special character (@$!%*?&)');

export const loginUserSchema = Yup.object({
  email: email,
  password: password,
});

export const registerUserSchema = Yup.object({
  email: email,
  password: password,
  firstName: Yup
    .string()
    .trim()
    .min(2, 'First name must be at least 2 characters long')
    .max(50, 'First name must be less than 50 characters long')
    .required('First name is required')
    .matches(/^[a-zA-Z]+$/, 'First name must contain only letters'),
  lastName: Yup
    .string()
    .trim()
    .min(2, 'Last name must be at least 2 characters long')
    .max(50, 'Last name must be less than 50 characters long')
    .required('Last name is required')
    .matches(/^[a-zA-Z]+$/, 'Last name must contain only letters'),
  age : Yup
    .number()
    .integer('Age must be a Number')
    .min(1, 'Age must be at least 1')
    .max(130, 'Age must be less than or equal to 130')
    .required('Age is required'),
});

export const flightSchema = Yup.object({
  flightNumber: Yup
    .string()
    .trim()
    .max(20, 'Flight number must be 20 characters or fewer')
    .required('Flight number is required'),
  origin: Yup
    .string()
    .trim()
    .max(100, 'Origin must be 100 characters or fewer')
    .required('Origin is required'),
  destination: Yup
    .string()
    .trim()
    .max(100, 'Destination must be 100 characters or fewer')
    .required('Destination is required')
    .test('different-airports', 'Origin and destination must be different', function (value) {
      return !value || !this.parent.origin ||
        value.toLowerCase() !== this.parent.origin.toLowerCase();
    }),
  departure: Yup
    .date()
    .typeError('Departure must be a valid date')
    .required('Departure Date is required')
    .test('future-departure', 'Departure must be in the future', (value) =>
      !value || value > new Date()
    ),
  arrival: Yup
    .date()
    .typeError('Arrival must be a valid date')
    .required('Arrival Date is required')
    .test('after-departure', 'Arrival must be after departure', function (value) {
      return !value || !this.parent.departure || value > this.parent.departure;
    }),
  totalSeats: Yup
    .number()
    .integer('Total seats must be an integer')
    .min(1, 'A flight must have at least one seat')
    .required('Total seats are required'),
  availableSeats: Yup
    .number()
    .integer('Available seats must be an integer')
    .min(0, 'Available seats cannot be negative')
    .when('totalSeats', ([totalSeats], schema) =>
      totalSeats === undefined
        ? schema
        : schema.max(totalSeats, 'Available seats cannot exceed total seats')
    ),
  fare: Yup
    .number()
    .min(0, 'Fare cannot be negative')
    .required('Fare is required'),
});

export const flightSearchSchema = Yup.object({
  origin: Yup.string().trim().max(100),
  destination: Yup.string().trim().max(100),
  departureDate: Yup.string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, 'Departure date must use YYYY-MM-DD format')
    .test('valid-date', 'Departure date must be a valid calendar date', (value) => {
      if (!value) return true;
      const date = new Date(`${value}T00:00:00.000Z`);
      return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
    }),
  passengers: Yup.number()
    .integer('Passengers must be an integer')
    .min(1, 'At least one passenger is required')
    .default(1),
});

export const bookingSchema = Yup.object({
  flightId: Yup.number()
    .integer('Flight ID must be an integer')
    .positive('Flight ID must be positive')
    .required('Flight ID is required'),
  seatCount: Yup.number()
    .integer('Seat count must be an integer')
    .min(1, 'At least one seat must be booked')
    .default(1),
});

export const idParamSchema = Yup.object({
  id: Yup.number()
    .integer('ID must be an integer')
    .positive('ID must be positive')
    .required('ID is required'),
});
