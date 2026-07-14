const db = require('../config/db');
const path = require('path');
const fs = require('fs');

exports.getAllMenus = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM menus WHERE is_active = 1');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching menus', error });
    }
};

exports.createMenu = async (req, res) => {
    try {
        const { name, price, category, icon } = req.body;
        let image_url = null;

        if (req.file) {
            image_url = `/uploads/${req.file.filename}`;
        }

        const [result] = await db.query(
            'INSERT INTO menus (name, price, category, icon, image_url) VALUES (?, ?, ?, ?, ?)',
            [name, price, category, icon || null, image_url]
        );

        res.status(201).json({
            id: result.insertId,
            name,
            price: parseInt(price),
            category,
            icon: icon || null,
            image_url,
            is_active: 1
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating menu', error });
    }
};

exports.deleteMenu = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('UPDATE menus SET is_active = 0 WHERE id = ?', [id]);
        res.json({ message: 'Menu deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting menu', error });
    }
};
