const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth/register');
const loginRoutes = require('./routes/auth/login');
const courseRoutes = require('./routes/courses/courses');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require('./config/database');

async function startServer() {
  try {
    await db.initDatabase();
    console.log('Database initialized successfully');

    // Routes
    app.use('/api/auth/register', authRoutes);
    app.use('/api/auth/login', loginRoutes);
    app.use('/api/courses', courseRoutes);

    // Health check
    app.get('/api/health', (req, res) => {
      res.json({ status: 'OK', message: 'Server is running' });
    });

    // Error handler
    app.use((err, req, res, next) => {
      console.error(err.stack);
      const status = err.status || 500;
      const response = {
        success: false,
        message: err.message || 'Internal Server Error'
      };
      if (process.env.NODE_ENV === 'development') {
        response.stack = err.stack;
      }
      res.status(status).json(response);
    });

    // 404 handler
    app.use((req, res) => {
      res.status(404).json({
        success: false,
        message: 'Route not found'
      });
    });

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

startServer();

