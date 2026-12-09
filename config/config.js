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
