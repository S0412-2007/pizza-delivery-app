const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  base: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PizzaItem',
    required: true
  },
  sauce: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PizzaItem',
    required: true
  },
  cheese: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PizzaItem',
    required: true
  },
  veggies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PizzaItem'
  }],
  totalPrice: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  orderStatus: {
    type: String,
    enum: ['placed', 'in_kitchen', 'out_for_delivery', 'delivered'],
    default: 'placed'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);