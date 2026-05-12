require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: String,
  phone: String,
  address: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    console.log('Cleared existing users');

    const hashedPassword = await bcrypt.hash('admin123', 10);

    await User.create([
      {
        name: 'Admin User',
        email: 'admin@farmersfriend.com',
        password: hashedPassword,
        role: 'admin',
        phone: '9876543210',
        address: 'Admin Office'
      },
      {
        name: 'Test Farmer',
        email: 'farmer@farmersfriend.com',
        password: hashedPassword,
        role: 'farmer',
        phone: '9876543211',
        address: 'Farm Address'
      },
      {
        name: 'Test Consumer',
        email: 'consumer@farmersfriend.com',
        password: hashedPassword,
        role: 'consumer',
        phone: '9876543212',
        address: 'Consumer Address'
      }
    ]);

    console.log('Users created successfully!');
    console.log('----------------------------');
    console.log('Admin    : admin@farmersfriend.com / admin123');
    console.log('Farmer   : farmer@farmersfriend.com / admin123');
    console.log('Consumer : consumer@farmersfriend.com / admin123');
    console.log('----------------------------');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

seed();
