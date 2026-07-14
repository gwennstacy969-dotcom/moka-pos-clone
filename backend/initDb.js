const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initDb() {
    try {
        console.log('Connecting to MySQL to initialize database...');
        
        // 1. Connect without database selected to create it if missing
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });

        const dbName = process.env.DB_NAME || 'mokapos_db';
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
        console.log(`Database '${dbName}' created or already exists.`);
        
        await connection.query(`USE \`${dbName}\`;`);

        // 2. Read schema.sql
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // 3. Execute schema statements
        const statements = schema.split(';').filter(stmt => stmt.trim() !== '');
        
        for (let stmt of statements) {
            if (stmt.trim()) {
                await connection.query(stmt);
            }
        }
        
        console.log('Database schema successfully initialized!');
        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error('Error initializing database:', error);
        process.exit(1);
    }
}

initDb();
