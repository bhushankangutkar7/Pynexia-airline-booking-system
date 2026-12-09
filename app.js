import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { dbConnect } from './src/config/DBConnect.js';
import globalErrorHandler from './src/middleware/GlobalErrorHandler.js';
import Constants from './src/config/Constants.js';
import sendResponse from './src/utils/SendResponse.js';
import apiRoutes from './src/routes/index.js';

const { PORT } = Constants;

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res, next) => {
  sendResponse(res, 200, 'Server is healthy');
});

app.use('/api/v1', apiRoutes);

app.use(globalErrorHandler);

// Start server
const startServer = async () => {
  try {
    await dbConnect();
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Server startup failed:', error);
    process.exit(1);
  }
};

startServer();