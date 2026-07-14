const db = require('../config/db');

exports.getAllDiscounts = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM discounts WHERE is_active = 1');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching discounts', error });
    }
};

exports.createDiscount = async (req, res) => {
    try {
        const { name, percentage_value } = req.body;
        const [result] = await db.query(
            'INSERT INTO discounts (name, percentage_value) VALUES (?, ?)',
            [name, percentage_value]
        );
        res.status(201).json({ id: result.insertId, name, percentage_value, is_active: 1 });
    } catch (error) {
        res.status(500).json({ message: 'Error creating discount', error });
    }
};

exports.deleteDiscount = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('UPDATE discounts SET is_active = 0 WHERE id = ?', [id]);
        res.json({ message: 'Discount deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting discount', error });
    }
};
