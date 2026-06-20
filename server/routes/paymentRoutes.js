const express = require('express');
const router = express.Router();
const { createPaymentOrder, confirmPayment } = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/create', protect, createPaymentOrder);
router.post('/confirm', protect, confirmPayment);

module.exports = router;