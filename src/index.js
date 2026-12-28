
require('dotenv').config();

const express = require('express');
const path = require('path');
const sequelize = require('./config/database');

// Inisialisasi model dan relasi
require('./models');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const hewanRoutes = require('./routes/hewan.routes');

const app = express();

// Middleware dasar
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Koneksi database untuk setiap request API
let databaseConnection;

app.use('/api', async (req, res, next) => {
  try {
    if (!databaseConnection) {
      databaseConnection = sequelize.authenticate().catch((error) => {
        databaseConnection = null;
        throw error;
      });
    }

    await databaseConnection;
    next();
  } catch (error) {
    console.error('Database connection failed:', error.message);

    res.status(500).json({
      success: false,
      message: 'Database connection failed'
    });
  }
});

// File website
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/hewan', hewanRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'TernakKu API is running!',
    database: 'PostgreSQL'
  });
});

// Jalankan server ketika di lokal
if (require.main === module) {
  async function startServer() {
    try {
      await sequelize.authenticate();
      console.log('Database PostgreSQL connected!');

      await sequelize.sync();
      console.log('Database models synchronized!');

      const PORT = process.env.PORT || 3000;

      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    } catch (error) {
      console.error('Server startup failed:', error);
      process.exit(1);
    }
  }

  startServer();
}

module.exports = app;
