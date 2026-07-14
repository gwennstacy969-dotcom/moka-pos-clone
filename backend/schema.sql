-- =======================================================
-- Database Schema untuk Moka POS (Caffe Banyu Biru Gank)
-- =======================================================

-- 1. Tabel Users (Untuk menyimpan data Admin & Kasir)
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('admin', 'kasir') DEFAULT 'kasir',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabel Menus (Untuk menyimpan daftar produk/makanan/minuman)
CREATE TABLE menus (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category ENUM('Coffee', 'Non-Coffee', 'Food & Snacks') NOT NULL,
    icon VARCHAR(10), 
    image_url VARCHAR(255), -- Menyimpan path foto produk jika diupload
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Tabel Discounts (Untuk menyimpan daftar promo)
CREATE TABLE discounts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    percentage_value INT NOT NULL CHECK(percentage_value >= 0 AND percentage_value <= 100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Tabel Orders/Transactions (Untuk mencatat transaksi pembayaran)
CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cashier_id INT NOT NULL,
    discount_id INT NULL,
    subtotal DECIMAL(12,2) NOT NULL,
    discount_amount DECIMAL(12,2) DEFAULT 0.00,
    grand_total DECIMAL(12,2) NOT NULL,
    payment_method ENUM('Cash', 'QRIS') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (cashier_id) REFERENCES users(id),
    FOREIGN KEY (discount_id) REFERENCES discounts(id)
);

-- 5. Tabel Transaction Items (Untuk mencatat detail menu yang dibeli per transaksi)
CREATE TABLE transaction_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    transaction_id INT NOT NULL,
    menu_id INT NOT NULL,
    quantity INT NOT NULL CHECK(quantity > 0),
    price_at_transaction DECIMAL(10,2) NOT NULL, -- Harga saat itu (berjaga-jaga jika harga menu berubah di masa depan)
    FOREIGN KEY (transaction_id) REFERENCES transactions(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_id) REFERENCES menus(id)
);

-- 6. Tabel Chat/Notifications (Untuk fitur pesan 2 arah Admin & Kasir)
CREATE TABLE notifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    recipient_id INT NULL, -- NULL bisa berarti "Broadcast ke Semua Kasir"
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id),
    FOREIGN KEY (recipient_id) REFERENCES users(id)
);

-- =======================================================
-- CONTOH DATA (Seeder)
-- =======================================================

-- Insert Default Users
INSERT INTO users (username, password_hash, full_name, role) VALUES 
('admin', 'hash_password_disini', 'Admin Pusat', 'admin'),
('ayu', 'hash_password_disini', 'Ayu', 'kasir'),
('budi', 'hash_password_disini', 'Budi', 'kasir');

-- Insert Default Menus
INSERT INTO menus (name, price, category, icon) VALUES 
('Kopi Susu Aren', 25000, 'Coffee', '☕'),
('Matcha Latte', 28000, 'Non-Coffee', '🍵'),
('Kentang Goreng', 15000, 'Food & Snacks', '🍟');

-- Insert Default Discounts
INSERT INTO discounts (name, percentage_value) VALUES 
('Tanpa Diskon', 0),
('Diskon Karyawan (10%)', 10);
