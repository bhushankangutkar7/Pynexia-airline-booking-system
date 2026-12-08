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
  .trim()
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
    .matches(/^[a-zA-Z]+$/, 'Last name must contain only letters'),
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
    .max(100, 'Age must be less than or equal to 100')
    .required('Age is required'),
});

export const flightSchema = Yup.object({
  flightNumber: Yup
    .string()
    .trim(),
  departure: Yup
    .date()
    .required('Departure Date is required'),
  arrival: Yup
    .date()
    .required('Arrival Date is required'),
});
