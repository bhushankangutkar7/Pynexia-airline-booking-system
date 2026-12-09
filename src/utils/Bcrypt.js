import bcrypt from 'bcrypt';

export const hashPassword = async(password) => {
  try {
    const salt = await bcrypt.genSalt(SALT_ROUNDS);
    const hashed = await bcrypt.hash(password, salt);
    return hashed;
  } catch (err) {
    console.error(`Error hashing password: ${err.message}`);
    throw new Error(`Error hashing password: ${err}`);
  };
};

export const verifyHashedPassword = async(password, hash) => {
  try{
    const isSame = await bcrypt.compare(password, hash);
    return isSame;
  } catch (err) {
    console.error(`Error verifying password: ${err.message}`);
    throw new Error(`Error verifying password: ${err}`);
  };
};