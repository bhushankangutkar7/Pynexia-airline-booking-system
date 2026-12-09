import UserModel from '../models/UserModel.js';
import httpError from '../utils/HttpError.js';
import sendResponse from '../utils/SendResponse.js';
import { generateToken } from '../utils/JWT.js';
import { hashPassword, verifyPassword } from '../utils/Bcrypt.js';

const publicUser = (user) => ({
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  age: user.age,
  email: user.email,
});

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.validatedBody;
    const user = await UserModel.findOne({ where: { email } });

    if (!user || !(await verifyPassword(password, user.password))) {
      throw httpError(401, 'Invalid email or password');
    }

    const accessToken = generateToken({id: user.id});

    return sendResponse(res, 200, 'Login successful', {
      user: publicUser(user),
      token: accessToken,
    });
  } catch (error) {
    return next(error);
  }
};

export const register = async (req, res, next) => {
  try {
    const { password, ...userDetails } = req.validatedBody;
    const hashedPassword = await hashPassword(password);

    const user = await UserModel.create({
      ...userDetails,
      password: hashedPassword,
    });

    const accessToken = generateToken({id: user.id});

    return sendResponse(res, 201, 'Passenger registered successfully', {
      user: publicUser(user),
      token: accessToken,
    });

  } catch (error) {
    return next(error);
  }
};
