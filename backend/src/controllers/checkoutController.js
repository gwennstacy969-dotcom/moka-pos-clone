const db = require('../config/db');

exports.checkout = async (req, res) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        const cashier_id = req.user.id;
        const { cart, subtotal, grand_total, payment_method } = req.body;

        if (!cart || cart.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }

        // 1. Insert transaction
        const [transResult] = await connection.query(
            `INSERT INTO transactions (cashier_id, subtotal, grand_total, payment_method) 
             VALUES (?, ?, ?, ?)`,
            [cashier_id, subtotal, grand_total, payment_method]
        );
        const transaction_id = transResult.insertId;

        // 2. Insert transaction items
        for (const item of cart) {
            await connection.query(
                `INSERT INTO transaction_items (transaction_id, menu_id, quantity, price_at_transaction)
                 VALUES (?, ?, ?, ?)`,
                [transaction_id, item.id, item.qty, item.price]
            );
        }

        await connection.commit();
        res.status(201).json({ message: 'Transaction successful', transaction_id });
    } catch (error) {
        await connection.rollback();
        console.error(error);
        res.status(500).json({ message: 'Transaction failed', error });
    } finally {
        connection.release();
    }
};
