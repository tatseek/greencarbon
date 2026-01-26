/**
 * ============================
 * DATABASE CONNECTION (DEBUG)
 * ============================
 */

// 🔴 FORCE dotenv to load (no condition for debugging)
require('dotenv').config();

// ===== DEBUG BLOCK =====
console.log('================ DATABASE DEBUG ================');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log(
  'Loaded ENV keys:',
  Object.keys(process.env).filter(k =>
    k.includes('DATABASE') || k.includes('NODE')
  )
);
console.log('RAW DATABASE_URL:', process.env.DATABASE_URL);
console.log('DATABASE_URL type:', typeof process.env.DATABASE_URL);
console.log('================================================');
// ===== END DEBUG BLOCK =====

const { Pool } = require('pg');

// HARD FAIL if DATABASE_URL is missing
if (!process.env.DATABASE_URL) {
  throw new Error('❌ DATABASE_URL is UNDEFINED. .env is not loading.');
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
  family: 4,                 // 👈 FORCE IPv4 (THIS FIXES IT)
  connectionTimeoutMillis: 10000,
});


// Additional parsing/debug info to help diagnose "Tenant or user not found"
try {
  const parsed = new URL(process.env.DATABASE_URL);
  console.log('--- Parsed DATABASE_URL ---');
  console.log('protocol:', parsed.protocol);
  console.log('username:', decodeURIComponent(parsed.username));
  console.log('host:', parsed.hostname);
  console.log('port:', parsed.port || '(default)');
  console.log('database:', parsed.pathname ? parsed.pathname.replace('/', '') : '(none)');
  console.log('---------------------------');
  if (parsed.hostname && parsed.hostname.includes('pooler.supabase.com')) {
    console.log('Note: URL points to Supabase pooler. If authentication fails, try the direct DB host/port (5432) connection string from Supabase dashboard.');
  }
} catch (err) {
  console.warn('Could not parse DATABASE_URL for additional debug:', err.message);
}

// Log successful connections
pool.on('connect', () => {
  console.log('✅ Database connection established');
});

// Handle pool errors safely
pool.on('error', (err) => {
  console.error('❌ Database pool error:', err.message);
});

// Query helper
const query = async (text, params) => {
  console.log('➡️ Running query:', text.split('\n')[0]);
  try {
    const res = await pool.query(text, params);
    console.log('✅ Query OK | rows:', res.rowCount);
    return res;
  } catch (err) {
    console.error('❌ Query failed:', err.message);
    throw err;
  }
};

module.exports = { pool, query };
