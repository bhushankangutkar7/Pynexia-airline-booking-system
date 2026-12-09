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



function normalizeTableName(entry) {
  if (typeof entry === 'string') return entry.toLowerCase();
  if (entry && typeof entry === 'object') {
    return String(entry.tableName || entry.table_name || '').toLowerCase();
  }
  return '';
}

async function checkMissingTables() {
  const queryInterface = sequelize.getQueryInterface();
  const rawTables = await queryInterface.showAllTables();
  const existingTables = new Set(rawTables.map(normalizeTableName));

  const expectedTables = Object.values(sequelize.models).map((model) =>
    normalizeTableName(model.getTableName())
  );

  return expectedTables.filter(
    (tableName) => tableName && !existingTables.has(tableName)
  );
}





const dbConnect = async() => {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');

    const missingTables = await checkMissingTables();
    if (missingTables.length > 0) {
      throw new Error(
        `Missing table(s): ${missingTables.join(', ')}. Migration is required.`
      );
    }

    return sequelize;
  } catch(error) {
    console.error('Database connection failed:', error);
    console.error('Closing Database Connection ....');
    await sequelize.close();
    throw error;
  }
};

export { sequelize, dbConnect };