const PizzaItem = require('../models/PizzaItems');

// Get all pizza items, grouped by category
exports.getAllItems = async (req, res) => {
  try {
    const items = await PizzaItem.find({ isAvailable: true });

    // Group items by category for easier frontend use
    const grouped = {
      base: items.filter(item => item.category === 'base'),
      sauce: items.filter(item => item.category === 'sauce'),
      cheese: items.filter(item => item.category === 'cheese'),
      veggie: items.filter(item => item.category === 'veggie')
    };

    res.status(200).json(grouped);
  } catch (error) {
    console.error('Get items error:', error);
    res.status(500).json({ message: 'Server error fetching pizza items' });
  }
};