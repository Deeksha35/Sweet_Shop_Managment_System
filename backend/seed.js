require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('./src/utils/database');
const User = require('./src/models/User');
const Sweet = require('./src/models/Sweet');

const sampleSweets = [
  {
    name: 'Chocolate Truffles',
    description: 'Decadent chocolate truffles with rich cocoa coating',
    category: 'Chocolate',
    price: 299,
    quantity: 50,
    image: 'pexels-pixabay-162688.jpg',
    rating: 4.8,
  },
  {
    name: 'Strawberry Delight Cake',
    description: 'Fresh strawberry cake with whipped cream',
    category: 'Cake',
    price: 499,
    quantity: 30,
    image: 'pexels-jeremy-wong-382920-1038711.jpg',
    rating: 4.6,
  },
  {
    name: 'Butterscotch Candy',
    description: 'Classic butterscotch hard candies',
    category: 'Candy',
    price: 149,
    quantity: 100,
    image: 'pexels-ella-olsson-572949-3026803.jpg',
    rating: 4.3,
  },
  {
    name: 'Chocolate Chip Cookies',
    description: 'Crispy cookies loaded with chocolate chips',
    category: 'Cookies',
    price: 199,
    quantity: 75,
    image: 'pexels-pixabay-162766.jpg',
    rating: 4.7,
  },
  {
    name: 'Caramel Toffee Bites',
    description: 'Chewy toffee bites with caramel filling',
    category: 'Toffee',
    price: 249,
    quantity: 60,
    image: 'pexels-polina-tankilevitch-4109996.jpg',
    rating: 4.5,
  },
  {
    name: 'Rainbow Lollipops',
    description: 'Colorful fruit-flavored lollipops',
    category: 'Lollipop',
    price: 99,
    quantity: 150,
    image: 'pexels-polina-tankilevitch-4109998.jpg',
    rating: 4.2,
  },
  {
    name: 'Raspberry Jelly Cubes',
    description: 'Fruity jelly cubes with intense raspberry flavor',
    category: 'Jelly',
    price: 179,
    quantity: 80,
    image: 'pexels-valeriya-1247670.jpg',
    rating: 4.4,
  },
  {
    name: 'Dark Chocolate Bark',
    description: 'Premium dark chocolate with nuts and dried fruits',
    category: 'Chocolate',
    price: 349,
    quantity: 40,
    image: 'pexels-anna-wlodarczyk-1284606-2451673.jpg',
    rating: 4.9,
  },
  {
    name: 'Vanilla Sugar Cookies',
    description: 'Soft vanilla cookies with sugar coating',
    category: 'Cookies',
    price: 189,
    quantity: 85,
    image: 'pexels-emma-jones-259946-793269.jpg',
    rating: 4.6,
  },
  {
    name: 'Strawberry Taffy',
    description: 'Chewy strawberry-flavored taffy candy',
    category: 'Candy',
    price: 159,
    quantity: 120,
    image: 'pexels-taryn-elliott-4099127.jpg',
    rating: 4.5,
  },
  {
    name: 'Chocolate Cheesecake',
    description: 'Rich chocolate cheesecake with ganache topping',
    category: 'Cake',
    price: 599,
    quantity: 20,
    image: 'pexels-coralbellestudios-733835.jpg',
    rating: 4.8,
  },
  {
    name: 'Mint Chocolate Fudge',
    description: 'Smooth mint chocolate fudge pieces',
    category: 'Chocolate',
    price: 279,
    quantity: 55,
    image: 'pexels-myfoodie-2680603.jpg',
    rating: 4.7,
  },
];

async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await connectDB();

    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Sweet.deleteMany({});

    console.log('Creating admin user...');
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@sweetshop.com',
      password: 'admin123456',
      role: 'admin',
    });
    console.log('✓ Admin user created:', adminUser.email);

    console.log('Creating regular user...');
    const regularUser = await User.create({
      username: 'customer',
      email: 'customer@sweetshop.com',
      password: 'customer123456',
      role: 'user',
    });
    console.log('✓ Regular user created:', regularUser.email);

    console.log('Seeding sweets...');
    const createdSweets = await Sweet.insertMany(sampleSweets);
    console.log(`✓ ${createdSweets.length} sweets created successfully`);

    console.log('\n=== Seed Data Summary ===');
    console.log(`Users: 2 (1 admin, 1 regular)`);
    console.log(`Sweets: ${createdSweets.length}`);
    console.log('\nAdmin Credentials:');
    console.log('  Email: admin@sweetshop.com');
    console.log('  Password: admin123456');
    console.log('\nCustomer Credentials:');
    console.log('  Email: customer@sweetshop.com');
    console.log('  Password: customer123456');

    await disconnectDB();
    console.log('\n✓ Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
