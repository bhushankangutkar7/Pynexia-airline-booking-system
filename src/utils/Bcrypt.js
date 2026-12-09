import bcrypt from 'bcrypt';
import Constants from '../config/Constants.js';

const { SALT_ROUNDS } = Constants;
const saltRounds = Number(SALT_ROUNDS);

if (!Number.isInteger(saltRounds) || saltRounds < 4 || saltRounds > 31) {
  throw new Error('SALT_ROUNDS must be an integer between 4 and 31');
}

export const hashPassword = async(password) => {
  try {
    const salt = await bcrypt.genSalt(saltRounds);
    const hashed = await bcrypt.hash(password, salt);
    return hashed;
  } catch (err) {
    console.error(`Error hashing password: ${err.message}`);
    throw new Error(`Error hashing password: ${err}`);
  };
};

export const verifyPassword = async(password, hash) => {
  try{
    const isSame = await bcrypt.compare(password, hash);
    return isSame;
  } catch (err) {
    console.error(`Error verifying password: ${err.message}`);
    throw new Error(`Error verifying password: ${err}`);
  };
};