const db = require('../config/db');

exports.getSalesChart = async (req, res) => {
    try {
        const { type } = req.query; // 'weekly' or 'monthly'
        let query = '';
        
        // This is a simplified mock query since building real daily/weekly aggregates 
        // requires extensive date math. We will return real aggregates from transactions table.
        // For simplicity, we just group by DATE(created_at).
        
        query = `
            SELECT DATE(created_at) as date, SUM(grand_total) as sales 
            FROM transactions 
            GROUP BY DATE(created_at)
            ORDER BY date DESC
            LIMIT 7
        `;
        
        const [rows] = await db.query(query);
        
        // Format for recharts
        const formatted = rows.map(r => ({
            name: new Date(r.date).toLocaleDateString('id-ID', { weekday: 'short' }),
            sales: parseFloat(r.sales)
        })).reverse();

        res.json(formatted);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching sales chart', error });
    }
};

exports.getLeaderboard = async (req, res) => {
    try {
        const query = `
            SELECT m.id, m.name, SUM(ti.quantity) as total_sold
            FROM menus m
            LEFT JOIN transaction_items ti ON m.id = ti.menu_id
            GROUP BY m.id
            ORDER BY total_sold DESC
        `;
        const [rows] = await db.query(query);
        
        res.json(rows.map(r => ({
            id: r.id,
            name: r.name,
            total_sold: parseInt(r.total_sold) || 0
        })));
    } catch (error) {
        res.status(500).json({ message: 'Error fetching leaderboard', error });
    }
};
