const db = require('../config/db');
const bcrypt = require('bcrypt');

exports.getAllUsers = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id, username, full_name, role FROM users');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error });
    }
};

exports.changePassword = async (req, res) => {
    try {
        const { id } = req.params;
        const { newPassword } = req.body;

        if (!newPassword) {
            return res.status(400).json({ message: 'Password baru tidak boleh kosong' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await db.query('UPDATE users SET password_hash = ? WHERE id = ?', [hashedPassword, id]);

        res.json({ message: 'Password berhasil diubah' });
    } catch (error) {
        res.status(500).json({ message: 'Error changing password', error });
    }
};

exports.createUser = async (req, res) => {
    try {
        const { username, password, full_name, role } = req.body;
        
        if (!username || !password || !full_name) {
            return res.status(400).json({ message: 'Semua field harus diisi' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await db.query(
            'INSERT INTO users (username, password_hash, full_name, role) VALUES (?, ?, ?, ?)',
            [username.toLowerCase().replace(/\s/g, ''), hashedPassword, full_name, role || 'kasir']
        );

        res.status(201).json({ message: 'User berhasil ditambahkan', id: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Gagal menambahkan user', error });
    }
};
