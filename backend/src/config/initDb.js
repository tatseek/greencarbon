const { pool } = require('./database');

const initDatabase = async () => {
  try {
    console.log(' Initializing database...');

    // Create users table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        first_name VARCHAR(100),
        last_name VARCHAR(100),
        phone VARCHAR(20),
        company VARCHAR(255),
        role VARCHAR(50) DEFAULT 'user',
        is_verified BOOLEAN DEFAULT false,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Users table created/verified');

    // Create contact_submissions table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS contact_submissions (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20),
        company VARCHAR(255),
        message TEXT NOT NULL,
        subject VARCHAR(255),
        status VARCHAR(50) DEFAULT 'new',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log(' Contact submissions table created/verified');

    // Create carbon_credits table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS carbon_credits (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        credits_amount DECIMAL(10, 2) NOT NULL,
        price_per_credit DECIMAL(10, 2) NOT NULL,
        total_price DECIMAL(10, 2) NOT NULL,
        project_type VARCHAR(100),
        status VARCHAR(50) DEFAULT 'pending',
        transaction_id VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log(' Carbon credits table created/verified');

    // Create solar_installations table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS solar_installations (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        address TEXT NOT NULL,
        property_type VARCHAR(100),
        roof_area DECIMAL(10, 2),
        monthly_bill DECIMAL(10, 2),
        preferred_date DATE,
        message TEXT,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Solar installations table created/verified');

    // Create index for better performance
    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
      CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_submissions(status);
      CREATE INDEX IF NOT EXISTS idx_carbon_user ON carbon_credits(user_id);
      CREATE INDEX IF NOT EXISTS idx_solar_user ON solar_installations(user_id);
    `);
    console.log(' Database indexes created/verified');

    console.log(' Database initialization completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error(' Database initialization failed:', error);
    process.exit(1);
  }
};

// Run initialization
initDatabase();
