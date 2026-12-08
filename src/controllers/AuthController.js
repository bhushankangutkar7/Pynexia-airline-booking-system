import UserModel from '../models/UserModel.js';

export const login = async(req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const User = await U

  } catch(error) {
    console.error('Error in login controller:', error);
    next(error);
  }
};

export const register = async(req, res, next) => {
  try {

  } catch(error) {
    console.error('Error in register controller:', error);
    next(error);
  }
};