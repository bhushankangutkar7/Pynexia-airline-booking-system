import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { dbConnect } from './src/config/DBConnect.js';
import globalErrorHandler from './src/middleware/GlobalErrorHandler.js';
import Constants from './src/config/Constants.js';
import sendResponse from './src/utils/SendResponse.js';
import authRoutes from './src/routes/AuthRoutes.js';

const { PORT } = Constants;

const app = express();

// Import DB Connect
dbConnect();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req, res, next) => {
  sendResponse(res, 200, 'Server is healthy');
});

app.use('/api/v1/auth/', authRoutes);

app.use(globalErrorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});