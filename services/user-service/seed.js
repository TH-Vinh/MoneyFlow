const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const UserProfile = require('./models/UserProfile');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/moneyflow_users';

// Đọc dữ liệu từ file JSON
const jsonPath = path.join(__dirname, '../../mongodb-import/user-service-profiles.json');
let profilesData = [];

if (fs.existsSync(jsonPath)) {
  const jsonData = fs.readFileSync(jsonPath, 'utf8');
  const jsonProfiles = JSON.parse(jsonData);
  
  // Chuyển đổi từ format MongoDB JSON sang format cho Mongoose
  profilesData = jsonProfiles.map(profile => ({
    userId: profile.userId,
    fullName: profile.fullName,
    phone: profile.phone,
    address: profile.address,
    avatar: profile.avatar,
    currency: profile.currency || 'VND',
    language: profile.language || 'vi',
    budgetLimit: profile.budgetLimit || 0,
    notifications: profile.notifications || {
      email: true,
      push: true
    },
    createdAt: profile.createdAt?.$date ? new Date(profile.createdAt.$date) : new Date(),
    updatedAt: profile.updatedAt?.$date ? new Date(profile.updatedAt.$date) : new Date()
  }));
  
  console.log(`Loaded ${profilesData.length} profiles from JSON file`);
} else {
  console.log('JSON file not found, using default data');
  // Dữ liệu mặc định
  profilesData = [];
}

async function seedProfiles() {
  try {
    // Kết nối MongoDB
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');

    // Xóa dữ liệu cũ
    await UserProfile.deleteMany({});
    console.log('Cleared existing profiles');

    // Tạo profiles mới
    for (const profileData of profilesData) {
      const profile = new UserProfile(profileData);
      await profile.save();
      console.log(`Created profile for user: ${profileData.userId} (${profileData.fullName || 'N/A'})`);
    }

    console.log(`\n✅ Created ${profilesData.length} profiles!`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding profiles:', error);
    process.exit(1);
  }
}

seedProfiles();
