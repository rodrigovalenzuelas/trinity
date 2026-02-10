const { Pool } = require('pg');

const connectionString = 'postgresql://postgres:jbhegpfphaacprnrnnhbhhotlhwdrdm6@astrotrinity-supabase-74d5ef-76-13-166-72.traefik.me:5432/postgres';

const pool = new Pool({
    connectionString,
});

async function testConnection() {
    try {
        const client = await pool.connect();
        console.log('Successfully connected to database');
        const res = await client.query('SELECT NOW()');
        console.log('Current time from DB:', res.rows[0]);
        client.release();
    } catch (err) {
        console.error('Connection error:', err);
    } finally {
        await pool.end();
    }
}

testConnection();
