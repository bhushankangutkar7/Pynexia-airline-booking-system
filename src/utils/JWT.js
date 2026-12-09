import jwt from 'jsonwebtoken';
import Constants from '../config/Constants.js';

const {JWT_SECRET, JWT_EXPIRES_IN} = Constants;

export const generateToken = (payload) => jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

export const verifyToken = (token) => jwt.verify(token, JWT_SECRET)
