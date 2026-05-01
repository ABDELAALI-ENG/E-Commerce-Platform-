import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Product from './models/Product.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Product.deleteMany();
    console.log('Cleared existing data');

    // Create admin user
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin123', salt);
    
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@shophub.com',
      password: hashedPassword,
      role: 'admin',
      phone: '+1234567890'
    });

    // Create customer user
    const customerPassword = await bcrypt.hash('customer123', salt);
    const customerUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: customerPassword,
      role: 'customer',
      phone: '+1987654321',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      }
    });

    console.log('Created users');

    // Create sample products
    const products = [
      {
        name: 'Wireless Bluetooth Headphones',
        description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality.',
        price: 79.99,
        category: 'Electronics',
        stock: 50,
        sku: 'WBH-001',
        images: [
          { url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', alt: 'Wireless Headphones' }
        ],
        specifications: {
          'Battery Life': '30 hours',
          'Connectivity': 'Bluetooth 5.0',
          'Noise Cancellation': 'Active'
        }
      },
      {
        name: 'Smart Watch Pro',
        description: 'Advanced fitness tracking, heart rate monitor, GPS, and smartphone notifications on your wrist.',
        price: 199.99,
        category: 'Electronics',
        stock: 30,
        sku: 'SWP-002',
        images: [
          { url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', alt: 'Smart Watch' }
        ],
        specifications: {
          'Display': '1.4 inch AMOLED',
          'Water Resistance': '5ATM',
          'Battery': '7 days'
        }
      },
      {
        name: 'Laptop Backpack',
        description: 'Durable water-resistant backpack with padded laptop compartment, USB charging port, and multiple pockets.',
        price: 49.99,
        category: 'Accessories',
        stock: 100,
        sku: 'LBP-003',
        images: [
          { url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', alt: 'Laptop Backpack' }
        ]
      },
      {
        name: 'Mechanical Keyboard',
        description: 'RGB mechanical gaming keyboard with Cherry MX switches, programmable keys, and aluminum frame.',
        price: 129.99,
        category: 'Electronics',
        stock: 45,
        sku: 'MKB-004',
        images: [
          { url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop', alt: 'Mechanical Keyboard' }
        ]
      },
      {
        name: 'Running Shoes',
        description: 'Lightweight running shoes with responsive cushioning, breathable mesh upper, and durable rubber outsole.',
        price: 89.99,
        category: 'Sports',
        stock: 75,
        sku: 'RS-005',
        images: [
          { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', alt: 'Running Shoes' }
        ]
      },
      {
        name: 'Coffee Maker Deluxe',
        description: 'Programmable coffee maker with thermal carafe, brew strength control, and auto-shutoff feature.',
        price: 69.99,
        category: 'Home & Kitchen',
        stock: 40,
        sku: 'CMD-006',
        images: [
          { url: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop', alt: 'Coffee Maker' }
        ]
      },
      {
        name: 'Yoga Mat Premium',
        description: 'Extra thick non-slip yoga mat with carrying strap, perfect for yoga, pilates, and floor exercises.',
        price: 29.99,
        category: 'Sports',
        stock: 120,
        sku: 'YMP-007',
        images: [
          { url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop', alt: 'Yoga Mat' }
        ]
      },
      {
        name: 'Portable Speaker',
        description: 'Waterproof Bluetooth speaker with 360-degree sound, 12-hour playtime, and built-in microphone.',
        price: 39.99,
        category: 'Electronics',
        stock: 60,
        sku: 'PS-008',
        images: [
          { url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop', alt: 'Portable Speaker' }
        ]
      }
    ];

    await Product.insertMany(products);
    console.log('Created products');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📧 Test Accounts:');
    console.log('Admin: admin@shophub.com / admin123');
    console.log('Customer: john@example.com / customer123');
    
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
