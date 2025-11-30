// Script để fix password cho các users cũ
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/moneyflow_auth';

async function fixPasswords() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB\n');

    // Lấy tất cả users
    const users = await User.find({});
    console.log(`Found ${users.length} users\n`);

    const correctPassword = 'password123';
    const correctHash = await bcrypt.hash(correctPassword, 10);

    let fixedCount = 0;

    for (const user of users) {
      // Test password hiện tại
      const currentValid = await bcrypt.compare(correctPassword, user.password);
      
      if (!currentValid) {
        console.log(`Fixing password for: ${user.email}`);
        // Update password với hash mới
        await User.updateOne(
          { _id: user._id },
          { $set: { password: correctHash } }
        );
        fixedCount++;
        console.log(`  ✅ Fixed`);
      } else {
        console.log(`✓ Password OK for: ${user.email}`);
      }
    }

    console.log(`\n✅ Fixed ${fixedCount} users`);
    console.log('\nAll users now have password: password123');

    // Verify
    console.log('\nVerifying...');
    for (const user of users) {
      const updatedUser = await User.findById(user._id);
      const isValid = await bcrypt.compare(correctPassword, updatedUser.password);
      console.log(`  ${updatedUser.email}: ${isValid ? '✅' : '❌'}`);
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixPasswords();

