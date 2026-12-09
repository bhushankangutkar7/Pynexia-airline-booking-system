import User from '../models/UserModel.js';
import httpError from '../utils/HttpError.js';
import sendResponse from '../utils/SendResponse.js';
import { verifyToken } from '../utils/JWT.js';
import { Op } from 'sequelize';

export const isUser = async (req, res, next) => {
  try {
    const token = req.header(`Authorization`).split('Bearer ')[1]
    
    if(!token) {
      throw httpError(401, 'Missing token!');
    }

    const decodedToken = verifyToken(token);

    if (
      decodedToken === undefined || 
      decodedToken === null || 
      Array.isArray(decodedToken) || 
      !Object.entries(decodedToken).length
    ) {
      throw httpError(401, 'Invalid Token!')
    };

    const verifyUser = await User.findOne({
      where: {
        [Op.and]: [
          {id : decodedToken.id},
          {status: 'ACTIVE'},
          {role: 'USER'},
          {deletedAt: null},
        ]
      }
    });

    if (!verifyUser) throw httpError(401, 'Invalid Token!');

    req.decodedToken = decodedToken;
    req.user = verifyUser;
    next();

  } catch (error) {
    console.error(`User authentication failed: ${error.message}`);
    next(error);
  };
};

export const isAdmin = async (req, res, next) => {
  try {
    const token = req.header(`Authorization`).split('Bearer ')[1]
    
    if(!token) {
      throw httpError(401, 'Missing token!');
    }

    const decodedToken = verifyToken(token);

    if (
      decodedToken === undefined || 
      decodedToken === null || 
      Array.isArray(decodedToken) || 
      !Object.entries(decodedToken).length
    ) {
      throw httpError(401, 'Unauthorized Access!')
    };

    const verifyAdmin = await User.findOne({
      where: {
        [Op.and]: [
          {id : decodedToken.id},
          {status: 'ACTIVE'},
          {role: 'ADMIN'},
          {deletedAt: null},
        ]
      }
    });

    if (!verifyAdmin) throw httpError(403, 'Unauthorized Access!');

    req.decodedToken = decodedToken;
    req.user = verifyAdmin;
    next();

  } catch (error) {
    console.error(`Admin authentication failed: ${error.message}`);
    next(error);
  };
};