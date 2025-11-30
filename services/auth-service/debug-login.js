// Script để debug login issue
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/moneyflow_auth';

async function debugLogin() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB\n');

    // Test với email
    const testEmail = 'vu@yahoo.com';
    const testPassword = 'password123';

    console.log(`Testing login for: ${testEmail}`);
    console.log(`Password: ${testPassword}\n`);

    // Tìm user
    const user = await User.findOne({ email: testEmail });
    
    if (!user) {
      console.log('❌ User not found!');
      console.log('\nAvailable users:');
      const allUsers = await User.find({});
      allUsers.forEach(u => {
        console.log(`  - ${u.email} (${u.userId})`);
      });
      process.exit(1);
    }

    console.log('✅ User found:');
    console.log(`  Email: ${user.email}`);
    console.log(`  UserId: ${user.userId}`);
    console.log(`  Password hash: ${user.password.substring(0, 20)}...`);
    console.log(`  Hash length: ${user.password.length}`);

    // Test password
    console.log('\n🔐 Testing password...');
    const isValid = await bcrypt.compare(testPassword, user.password);
    
    if (isValid) {
      console.log('✅ Password is CORRECT!');
      console.log('\nThe issue might be:');
      console.log('  1. CORS issue');
      console.log('  2. Request format issue');
      console.log('  3. Service not running');
    } else {
      console.log('❌ Password is INCORRECT!');
      console.log('\nThe password hash in database does not match "password123"');
      console.log('\nSolution:');
      console.log('  1. Delete user and re-seed');
      console.log('  2. Or register new user via API');
      
      // Test với hash từ JSON
      const hashFromJSON = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';
      const matchJSON = await bcrypt.compare(testPassword, hashFromJSON);
      console.log(`\nTesting with hash from JSON: ${matchJSON}`);
      
      if (matchJSON) {
        console.log('✅ Hash from JSON is correct!');
        console.log('Updating user password...');
        await User.updateOne({ _id: user._id }, { $set: { password: hashFromJSON } });
        console.log('✅ Password updated! Try logging in again.');
      }
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

debugLogin();

