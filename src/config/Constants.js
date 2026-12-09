import dotenv from 'dotenv';

dotenv.config();

const requiredEnvVariables = [
  "PORT",
  'DB_NAME',
  'DB_USER',
  'DB_PASSWORD',
  'DB_HOST',
  'DB_PORT',
  'JWT_SECRET',
  'ADMIN_API_KEY',
];

// Check for missing environment variables
const missingVariables = requiredEnvVariables.filter(
  (key) => !process.env[key]?.trim()
);

if (missingVariables.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingVariables.join(', ')}`
  );
}

const DB_PORT = Number(process.env.DB_PORT);
const PORT = Number(process.env.PORT);

if (!Number.isInteger(DB_PORT) || DB_PORT < 1 || DB_PORT > 65535) {
  throw new Error('DB_PORT must be a valid port number (1-65535)');
}

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535 || PORT === DB_PORT) {
  throw new Error('PORT must be a valid port number (1-65535) and different from DB_PORT');
}

if (Buffer.byteLength(process.env.JWT_SECRET) < 32) {
  throw new Error('JWT_SECRET must be at least 32 bytes');
}

if (Buffer.byteLength(process.env.ADMIN_API_KEY) < 32) {
  throw new Error('ADMIN_API_KEY must be at least 32 bytes');
}

const Constants = {
  PORT,
  DB_NAME: process.env.DB_NAME,
  DB_USER: process.env.DB_USER,
  DB_PASSWORD: process.env.DB_PASSWORD,
  DB_HOST: process.env.DB_HOST,
  DB_PORT,
  JWT_SECRET: process.env.JWT_SECRET,
  ADMIN_API_KEY: process.env.ADMIN_API_KEY,
};

export default Constants;
