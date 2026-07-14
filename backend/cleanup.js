const mysql = require('mysql2/promise');
require('dotenv').config();

async function cleanDB() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'mokapos_db'
        });

        console.log('Removing Notifications table...');
        await connection.query('DROP TABLE IF EXISTS notifications');

        console.log('Removing discount foreign key from transactions...');
        try {
            await connection.query('ALTER TABLE transactions DROP FOREIGN KEY transactions_ibfk_2');
        } catch(e) {}
        
        try {
            await connection.query('ALTER TABLE transactions DROP COLUMN discount_id');
            await connection.query('ALTER TABLE transactions DROP COLUMN discount_amount');
        } catch(e) {}

        console.log('Removing Discounts table...');
        await connection.query('DROP TABLE IF EXISTS discounts');

        console.log('Cleanup successful!');
        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

cleanDB();
