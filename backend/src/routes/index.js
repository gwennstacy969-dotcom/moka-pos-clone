const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const authController = require('../controllers/authController');
const menuController = require('../controllers/menuController');
const discountController = require('../controllers/discountController');
const notificationController = require('../controllers/notificationController');
const checkoutController = require('../controllers/checkoutController');
const reportController = require('../controllers/reportController');

const { authenticateToken, authorizeRole } = require('../middleware/auth');

// Multer config for image upload
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../../public/uploads/'))
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname))
    }
});
const upload = multer({ storage: storage });

// Auth Routes
router.post('/login', authController.login);

// Public/Basic authenticated routes
router.use(authenticateToken);

// --- Menus ---
router.get('/menus', menuController.getAllMenus);
router.post('/menus', authorizeRole('admin'), upload.single('image'), menuController.createMenu);
router.delete('/menus/:id', authorizeRole('admin'), menuController.deleteMenu);

// --- Discounts (Removed by User) ---
// --- Notifications (Removed by User) ---

// --- Checkout ---
router.post('/checkout', authorizeRole('admin', 'kasir'), checkoutController.checkout);

// --- Reports ---
router.get('/reports/sales', authorizeRole('admin'), reportController.getSalesChart);
router.get('/reports/leaderboard', authorizeRole('admin'), reportController.getLeaderboard);

// --- Users (Admin only) ---
const userController = require('../controllers/userController');
router.get('/users', authorizeRole('admin'), userController.getAllUsers);
router.post('/users', authorizeRole('admin'), userController.createUser);
router.put('/users/:id/password', authorizeRole('admin'), userController.changePassword);

module.exports = router;
