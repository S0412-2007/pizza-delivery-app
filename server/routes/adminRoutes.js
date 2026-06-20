const express = require('express');
const router = express.Router();
const {
  getAllItemsAdmin,
  updateStock,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/adminMiddleware');

router.get('/items', protect, isAdmin, getAllItemsAdmin);
router.put('/items/:itemId/stock', protect, isAdmin, updateStock);
router.get('/orders', protect, isAdmin, getAllOrders);
router.put('/orders/:orderId/status', protect, isAdmin, updateOrderStatus);

module.exports = router;
