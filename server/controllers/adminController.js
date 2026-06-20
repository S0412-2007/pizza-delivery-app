const { sendLowStockAlert } = require('../utils/emailService');
const PizzaItem = require('../models/PizzaItems');
const Order = require('../models/Order');

exports.getAllItemsAdmin = async (req, res) => {
  try {
    const items = await PizzaItem.find();
    res.status(200).json(items);
  } catch (error) {
    console.error('Admin get items error:', error);
    res.status(500).json({ message: 'Server error fetching items' });
  }
};

exports.updateStock = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { stock } = req.body;

    if (stock === undefined || stock < 0) {
      return res.status(400).json({ message: 'Valid stock value is required' });
    }

    const item = await PizzaItem.findByIdAndUpdate(
      itemId,
      { stock, isAvailable: stock > 0 },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }

    res.status(200).json({ message: 'Stock updated successfully', item });
  } catch (error) {
    console.error('Update stock error:', error);
    res.status(500).json({ message: 'Server error updating stock' });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('base sauce cheese veggies')
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Server error fetching orders' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { orderStatus } = req.body;

    const validStatuses = ['placed', 'in_kitchen', 'out_for_delivery', 'delivered'];
    if (!validStatuses.includes(orderStatus)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }

    const order = await Order.findByIdAndUpdate(
      orderId,
      { orderStatus },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (orderStatus === 'in_kitchen') {
  const itemsToCheck = [order.base, order.sauce, order.cheese, ...order.veggies];

  for (const itemId of itemsToCheck) {
    const updatedItem = await PizzaItem.findByIdAndUpdate(
      itemId,
      { $inc: { stock: -1 } },
      { new: true }
    );

    if (updatedItem && updatedItem.stock < 20) {
      await sendLowStockAlert(updatedItem.name, updatedItem.stock);
    }
  }
}

    res.status(200).json({ message: 'Order status updated', order });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error updating order status' });
  }
};