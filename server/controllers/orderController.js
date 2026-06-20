const Order = require('../models/Order');
const PizzaItem = require('../models/PizzaItems');

// Create a new pizza order (before payment)
exports.createOrder = async (req, res) => {
  try {
    const { baseId, sauceId, cheeseId, veggieIds } = req.body;
    const userId = req.user.userId; // comes from the auth middleware

    // Fetch the selected items to calculate price and check stock
    const base = await PizzaItem.findById(baseId);
    const sauce = await PizzaItem.findById(sauceId);
    const cheese = await PizzaItem.findById(cheeseId);
    const veggies = await PizzaItem.find({ _id: { $in: veggieIds || [] } });

    if (!base || !sauce || !cheese) {
      return res.status(400).json({ message: 'Invalid base, sauce, or cheese selected' });
    }

    // Check stock availability
    if (base.stock <= 0 || sauce.stock <= 0 || cheese.stock <= 0) {
      return res.status(400).json({ message: 'One or more selected items are out of stock' });
    }
    for (const v of veggies) {
      if (v.stock <= 0) {
        return res.status(400).json({ message: `${v.name} is out of stock` });
      }
    }

    // Calculate total price
    const veggiesTotal = veggies.reduce((sum, v) => sum + v.price, 0);
    const totalPrice = base.price + sauce.price + cheese.price + veggiesTotal;

    // Create the order
    const order = new Order({
      user: userId,
      base: base._id,
      sauce: sauce._id,
      cheese: cheese._id,
      veggies: veggies.map(v => v._id),
      totalPrice
    });

    await order.save();

    res.status(201).json({
      message: 'Order created successfully. Proceed to payment.',
      order
    });

  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error creating order' });
  }
};

// Get logged-in user's orders
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.userId })
      .populate('base sauce cheese veggies')
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error fetching orders' });
  }
};