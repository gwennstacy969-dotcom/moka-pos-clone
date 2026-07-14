const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');
require('dotenv').config();

async function seed() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'mokapos_db'
        });

        // 1. Reset and Insert 9 Menus
        await connection.query('DELETE FROM transaction_items');
        await connection.query('DELETE FROM transactions');
        await connection.query('DELETE FROM menus');
        
        const menus = [
            ['Kopi Susu Aren', 25000, 'Coffee', '☕'],
            ['Kopi Hitam', 20000, 'Coffee', '☕'],
            ['Cappuccino', 28000, 'Coffee', '☕'],
            ['Espresso', 15000, 'Coffee', '☕'],
            ['Matcha Latte', 28000, 'Non-Coffee', '🍵'],
            ['Chocolate', 25000, 'Non-Coffee', '🍫'],
            ['Red Velvet', 28000, 'Non-Coffee', '🍰'],
            ['Kentang Goreng', 15000, 'Food & Snacks', '🍟'],
            ['Roti Bakar', 20000, 'Food & Snacks', '🍞']
        ];
        
        for (const m of menus) {
            await connection.query(
                'INSERT INTO menus (name, price, category, icon) VALUES (?, ?, ?, ?)',
                m
            );
        }
        console.log('9 Menus inserted.');

        // 2. Update Users (Admin & Kasir) with proper bcrypt passwords
        await connection.query('DELETE FROM notifications');
        await connection.query('DELETE FROM users');
        
        const hashAdmin = await bcrypt.hash('admin123', 10);
        const hashKasir = await bcrypt.hash('1234', 10);

        await connection.query(
            "INSERT INTO users (username, password_hash, full_name, role) VALUES ('admin', ?, 'Admin Pusat', 'admin')",
            [hashAdmin]
        );
        await connection.query(
            "INSERT INTO users (username, password_hash, full_name, role) VALUES ('ayu', ?, 'Ayu', 'kasir')",
            [hashKasir]
        );
        await connection.query(
            "INSERT INTO users (username, password_hash, full_name, role) VALUES ('budi', ?, 'Budi', 'kasir')",
            [hashKasir]
        );
        console.log('Users re-seeded with proper bcrypt passwords.');

        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

seed();
