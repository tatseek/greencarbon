if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}

const { Pool } = require('pg');
//require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

// Log successful connections (safe)
pool.on('connect', () => {
  console.log(' Database connection established');
});

// DO NOT EXIT PROCESS ON ERROR
pool.on('error', (err) => {
  console.error(' Database error (handled):', err.message);
  // Let Railway & pg handle reconnection
});

// Query helper
const query = async (text, params) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { duration, rows: res.rowCount });
    return res;
  } catch (error) {
    console.error('Database query error:', error.message);
    throw error;
  }
};

module.exports = { pool, query };

