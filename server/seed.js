require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Product = require('./models/Product');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to DB for seeding...');

    // Clear existing
    await User.deleteMany();
    await Product.deleteMany();

    // Create Admin
    const admin = await User.create({
      name: 'Artisan Admin',
      email: 'admin@hastakala.com',
      password: 'admin123456',
      role: 'admin',
      shopName: 'Hasta-Kala Artisan Shop'
    });
    console.log('Admin User Created');

    // Create Sample Products
    const products = [
      {
        name: 'Handmade Jute Bag',
        description: 'Eco-friendly and stylish jute bag handcrafted by local artisans.',
        price: 1200,
        category: 'Bags',
        stock: 15,
        images: ['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1000'],
        color: 'Beige'
      },
      {
        name: 'Bamboo Basket',
        description: 'Traditionally woven bamboo basket for home decor.',
        price: 850,
        category: 'Baskets',
        stock: 5,
        images: ['https://images.unsplash.com/photo-1591084728795-1149f32d9866?q=80&w=1000'],
        color: 'Natural'
      }
    ];

    await Product.insertMany(products);
    console.log('Sample Products Added');

    console.log('Seeding Successful!');
    process.exit();
  } catch (error) {
    console.error('Seeding Failed:', error.message);
    process.exit(1);
  }
};

seedData();
