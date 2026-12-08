import { Sequelize } from 'sequelize';
import Constants from './Constants.js';

const { ENV, DB_NAME, DB_USER, DB_PASSWORD, DB_HOST, DB_PORT } = Constants;

const sequelize = new Sequelize(
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  {
    host: DB_HOST,
    port: DB_PORT,
    dialect: 'mysql',
    logging: ENV === "prod" ? false : console.log,
    timezone: '+00:00',

    // Retry configuration
    retry: {
      max: 3,
      match: [
        /Deadlock/i,
      ],
    },

    // MySQL driver configuration
    dialectOptions: {
      connectTimeout: 10000,
    },
    
    // Default model configurations
    define: {
      timestamps: true,
      underscored: true,
    },
  }
);

const dbConnect = async() => {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    return sequelize;
  } catch(error) {
    console.error('Database connection failed:', error);
    console.error('Closing Database Connection ....');
    await sequelize.close();
  }
};

export { sequelize, dbConnect };