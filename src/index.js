
require('dotenv').config();

const express = require('express');
const path = require('path');
const sequelize = require('./config/database');

// Inisialisasi model dan relasi database
require('./models');

// Import routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const hewanRoutes = require('./routes/hewan.routes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Menampilkan file website dari folder public
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/hewan', hewanRoutes);

// Health Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'TernakKu API is running!',
    database: 'PostgreSQL'
  });
});

// Port server
const PORT = process.env.PORT || 3000;

// Menjalankan server
async function startServer() {
  try {
    // Menguji koneksi database
    await sequelize.authenticate();
    console.log('Database PostgreSQL connected!');

    // Sinkronisasi model dengan database
    await sequelize.sync();
    console.log('Database models synchronized!');

    // Menjalankan Express server
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Website: http://localhost:${PORT}`);
      console.log(`API Health: http://localhost:${PORT}/api/health`);
    });

  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
}

startServer();

module.exports = app;
