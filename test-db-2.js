const { Pool } = require('pg');

// Host from browser tab URL: astrotrinity-supabase-dias1t-b2cfa7-76-13-166-72.traefik.me
// Original password maintained: jbhegpfphaacprnrnnhbhhotlhwdrdm6
const connectionString = 'postgresql://postgres:jbhegpfphaacprnrnnhbhhotlhwdrdm6@astrotrinity-supabase-dias1t-b2cfa7-76-13-166-72.traefik.me:5432/postgres';

const pool = new Pool({
    connectionString,
});

async function testConnection() {
    try {
        console.log('Testing connection to:', connectionString);
        const client = await pool.connect();
        console.log('Successfully connected to database!');
        const res = await client.query('SELECT NOW()');
        console.log('Current time from DB:', res.rows[0]);
        client.release();
    } catch (err) {
        console.error('Connection error:', err.message);
    } finally {
        await pool.end();
    }
}

testConnection();
