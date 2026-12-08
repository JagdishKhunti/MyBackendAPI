import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import dotenv from 'dotenv';
import logger from './middleware/logger';
import errorHandler from './middleware/errorHandler';
import userRoutes from './routes/userRoutes';
import sequelize from './database';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(logger);

// Routes
app.use('/api/users', userRoutes);

// 404 handler - must be after all routes
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler - must be last
app.use(errorHandler);

// Connect to database then start server
sequelize.sync({ alter: true })
  .then(() => {
    console.log('Database connected and synced');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to database:', err);
    process.exit(1);
  });