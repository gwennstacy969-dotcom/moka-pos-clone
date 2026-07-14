const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('../config/db');

const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Find user by username
        const [users] = await db.query('SELECT * FROM users WHERE username = ? LIMIT 1', [username.toLowerCase().replace(/\s/g, '')]);
        
        if (users.length === 0) {
            return res.status(401).json({ message: 'Username tidak ditemukan' });
        }
        
        const user = users[0];
        
        // Verify password
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({ message: 'Password salah' });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role, name: user.full_name },
            process.env.JWT_SECRET || 'supersecretjwtkey_moka_pos_clone',
            { expiresIn: '1d' }
        );

        return res.json({ token, user: { id: user.id, role: user.role, name: user.full_name } });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during login' });
    }
};

module.exports = { login };
