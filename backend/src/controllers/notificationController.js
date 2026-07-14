const db = require('../config/db');

exports.getAllNotifications = async (req, res) => {
    try {
        // Fetch notifications joined with users for sender names
        const query = `
            SELECT n.id, n.message, n.created_at as time, 
                   s.full_name as sender, 
                   r.full_name as recipient
            FROM notifications n
            JOIN users s ON n.sender_id = s.id
            LEFT JOIN users r ON n.recipient_id = r.id
            ORDER BY n.created_at DESC
        `;
        const [rows] = await db.query(query);
        // Map db result to frontend format
        const formatted = rows.map(r => ({
            id: r.id,
            sender: r.sender,
            recipient: r.recipient || 'Semua Kasir',
            message: r.message,
            time: new Date(r.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }));
        res.json(formatted);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching notifications', error });
    }
};

exports.createNotification = async (req, res) => {
    try {
        // From req.user (JWT) we get sender_id
        const sender_id = req.user.id;
        const { recipient, message } = req.body;
        
        let recipient_id = null;
        if (recipient && recipient !== 'Semua Kasir') {
            const [users] = await db.query('SELECT id FROM users WHERE full_name = ? LIMIT 1', [recipient]);
            if (users.length > 0) recipient_id = users[0].id;
        }

        const [result] = await db.query(
            'INSERT INTO notifications (sender_id, recipient_id, message) VALUES (?, ?, ?)',
            [sender_id, recipient_id, message]
        );
        
        res.status(201).json({ id: result.insertId, message: 'Notification sent' });
    } catch (error) {
        res.status(500).json({ message: 'Error creating notification', error });
    }
};
