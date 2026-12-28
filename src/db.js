import pg from 'pg';

const { Pool } = pg;

export async function initDatabase(connectionString = process.env.DATABASE_URL) {
  if (!connectionString) {
    throw new Error('DATABASE_URL is required. Start PostgreSQL and set DATABASE_URL before running AttendTrack.');
  }

  const pool = new Pool({ connectionString });
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS classes (
        id BIGSERIAL PRIMARY KEY,
        code VARCHAR(30) NOT NULL UNIQUE,
        name VARCHAR(120) NOT NULL,
        instructor VARCHAR(120) NOT NULL DEFAULT ''
      );
      CREATE TABLE IF NOT EXISTS students (
        id BIGSERIAL PRIMARY KEY,
        roll_number VARCHAR(40) NOT NULL,
        name VARCHAR(120) NOT NULL,
        email VARCHAR(254) NOT NULL DEFAULT '',
        class_id BIGINT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
        UNIQUE(class_id, roll_number)
      );
      CREATE TABLE IF NOT EXISTS attendance (
        id BIGSERIAL PRIMARY KEY,
        student_id BIGINT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
        date DATE NOT NULL,
        status VARCHAR(10) NOT NULL CHECK(status IN ('present', 'absent', 'late')),
        UNIQUE(student_id, date)
      );
    `);
    return pool;
  } catch (error) {
    await pool.end();
    throw error;
  }
}
