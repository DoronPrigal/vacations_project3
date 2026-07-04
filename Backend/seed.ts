import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

async function seed() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'appuser',
    password: process.env.DB_PASSWORD || 'apppassword',
    database: process.env.DB_NAME || 'appdb',
  });

  // Create tables
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      firstName VARCHAR(50) NOT NULL,
      lastName VARCHAR(50) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role ENUM('user', 'admin') NOT NULL DEFAULT 'user'
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS vacations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      destination VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      startDate DATE NOT NULL,
      endDate DATE NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      imageFileName VARCHAR(255) NOT NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS likes (
      userId INT NOT NULL,
      vacationId INT NOT NULL,
      PRIMARY KEY (userId, vacationId),
      FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (vacationId) REFERENCES vacations(id) ON DELETE CASCADE
    )
  `);

  // Insert admin user
  const adminPassword = await bcrypt.hash('admin1234', 10);
  await pool.query(
    `INSERT IGNORE INTO users (firstName, lastName, email, password, role)
     VALUES (?, ?, ?, ?, ?)`,
    ['Admin', 'User', 'admin@vacation.com', adminPassword, 'admin']
  );

  // Insert 12 vacations
  const vacations = [
    ['Paris, France',      'Explore the Eiffel Tower, Louvre, and romantic boulevards of the City of Light.',   '2026-06-01', '2026-06-10', 3200, 'paris.jpg'],
    ['Rome, Italy',        'Walk through ancient history – Colosseum, Vatican, and authentic Italian cuisine.',  '2026-07-05', '2026-07-14', 2800, 'rome.jpg'],
    ['Barcelona, Spain',   'Gaudí architecture, vibrant nightlife, and beautiful Mediterranean beaches.',        '2026-08-01', '2026-08-09', 2600, 'barcelona.jpg'],
    ['New York, USA',      'Times Square, Central Park, Broadway shows, and the best skyline in the world.',    '2026-09-10', '2026-09-18', 5500, 'newyork.jpg'],
    ['Tokyo, Japan',       'A stunning blend of ultra-modern city life and traditional Japanese culture.',       '2026-10-01', '2026-10-12', 7200, 'tokyo.jpg'],
    ['Santorini, Greece',  'Iconic white-washed buildings, stunning sunsets, and crystal-clear Aegean waters.', '2026-07-20', '2026-07-28', 4100, 'santorini.jpg'],
    ['Maldives',           'Overwater bungalows, turquoise lagoons, and pristine coral reefs.',                  '2026-11-01', '2026-11-10', 9500, 'maldives.jpg'],
    ['Amsterdam, Netherlands', 'Charming canals, world-class museums, and vibrant cycling culture.',            '2026-08-15', '2026-08-22', 2400, 'amsterdam.jpg'],
    ['Dubai, UAE',         'Luxury shopping, futuristic architecture, and desert adventures.',                   '2026-12-01', '2026-12-09', 6000, 'dubai.jpg'],
    ['Prague, Czech Republic', 'Fairy-tale old town, gothic castles, and affordable Central European charm.',   '2026-09-01', '2026-09-08', 1800, 'prague.jpg'],
    ['Sydney, Australia',  'Opera House, Bondi Beach, and outdoor adventures in a stunning harbour city.',      '2027-01-10', '2027-01-20', 8300, 'sydney.jpg'],
    ['Lisbon, Portugal',   'Hilly streets, historic trams, fresh seafood, and gorgeous Atlantic coast views.',  '2026-10-15', '2026-10-23', 2200, 'lisbon.jpg'],
  ];

  for (const v of vacations) {
    await pool.query(
      `INSERT IGNORE INTO vacations (destination, description, startDate, endDate, price, imageFileName)
       VALUES (?, ?, ?, ?, ?, ?)`,
      v
    );
  }

  console.log('Seed completed successfully!');
  console.log('Admin login: admin@vacation.com / admin1234');
  await pool.end();
}

seed().catch(console.error);
