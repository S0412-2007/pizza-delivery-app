require('dotenv').config();
const mongoose = require('mongoose');
const PizzaItem = require('./models/PizzaItems');

const items = [
  // 5 Bases
  { category: 'base', name: 'Thin Crust', price: 150, stock: 50 },
  { category: 'base', name: 'Thick Crust', price: 170, stock: 50 },
  { category: 'base', name: 'Cheese Burst', price: 220, stock: 50 },
  { category: 'base', name: 'Whole Wheat', price: 180, stock: 50 },
  { category: 'base', name: 'Gluten Free', price: 250, stock: 50 },

  // 5 Sauces
  { category: 'sauce', name: 'Tomato Basil', price: 20, stock: 100 },
  { category: 'sauce', name: 'White Sauce', price: 30, stock: 100 },
  { category: 'sauce', name: 'BBQ Sauce', price: 25, stock: 100 },
  { category: 'sauce', name: 'Pesto', price: 35, stock: 100 },
  { category: 'sauce', name: 'Peri Peri', price: 30, stock: 100 },

  // Cheese options
  { category: 'cheese', name: 'Mozzarella', price: 40, stock: 100 },
  { category: 'cheese', name: 'Cheddar', price: 45, stock: 100 },
  { category: 'cheese', name: 'Parmesan', price: 50, stock: 100 },
  { category: 'cheese', name: 'Vegan Cheese', price: 60, stock: 100 },

  // Veggies (many options)
  { category: 'veggie', name: 'Onion', price: 10, stock: 100 },
  { category: 'veggie', name: 'Capsicum', price: 10, stock: 100 },
  { category: 'veggie', name: 'Mushroom', price: 20, stock: 100 },
  { category: 'veggie', name: 'Tomato', price: 10, stock: 100 },
  { category: 'veggie', name: 'Olives', price: 25, stock: 100 },
  { category: 'veggie', name: 'Sweet Corn', price: 15, stock: 100 },
  { category: 'veggie', name: 'Jalapeno', price: 20, stock: 100 },
  { category: 'veggie', name: 'Paneer', price: 35, stock: 100 }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    await PizzaItem.deleteMany({});
    await PizzaItem.insertMany(items);

    console.log(`Successfully seeded ${items.length} pizza items!`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDB();