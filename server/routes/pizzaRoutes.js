const express = require('express');
const router = express.Router();
const { getAllItems } = require('../controllers/pizzaController');
const { protect } = require('../middleware/authMiddleware');

router.get('/items', protect, getAllItems);

module.exports = router;