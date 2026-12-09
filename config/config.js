// import path from 'node:path';
// import { fileURLToPath } from 'node:url';
// import dotenv from 'dotenv';

// const configDirectory = path.dirname(fileURLToPath(import.meta.url));
// dotenv.config({ path: path.resolve(configDirectory, '../.env') });

// const requiredVariables = ['DB_USER', 'DB_PASSWORD', 'DB_NAME', 'DB_HOST', 'DB_PORT'];
// const missingVariables = requiredVariables.filter((key) => !process.env[key]?.trim());
// if (missingVariables.length > 0) {
//   throw new Error(`Missing database environment variables: ${missingVariables.join(', ')}`);
// }

// const dbConfig = {
//   username: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   database: process.env.DB_NAME,
//   host: process.env.DB_HOST,
//   port: Number(process.env.DB_PORT),
//   dialect: 'mysql',
//   migrationStorageTableName: 'migrations',
// };

// export default {
//   development: dbConfig,
//   test: dbConfig,
//   production: dbConfig,
// };


import Constants from '../src/config/Constants.js';
const {DB_USER, DB_PASSWORD, DB_NAME, DB_HOST, DB_PORT} = Constants;

const dbConfig = {
  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  host: DB_HOST,
  port: Number(DB_PORT),
  dialect: 'mysql',
  migrationStorageTableName: 'migrations',
};

export default {
  development: dbConfig,
  test: dbConfig,
  production: dbConfig,
};
