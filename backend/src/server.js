const app = require('./app');
const { pool } = require('./config/database');

const PORT = process.env.PORT || 3000;

// Start server FIRST
const server = app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
  console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Test DB connection AFTER startup (non-blocking)
(async () => {
  try {
    const res = await pool.query('SELECT NOW()');
    console.log(' Database connected at:', res.rows[0].now);
  } catch (err) {
    console.error(' Database connection failed (will retry on requests):', err.message);
  }
})();

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    pool.end(() => {
      console.log('Database pool closed');
      process.exit(0);
    });
  });
});


