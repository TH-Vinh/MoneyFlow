const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

// Passwords cần hash
const users = [
  { email: 'demo1@example.com', password: 'password123', userId: 'demo-user-1' },
  { email: 'demo2@example.com', password: 'password123', userId: 'demo-user-2' },
  { email: 'admin@moneyflow.com', password: 'admin123', userId: 'admin-user-1' }
];

async function generateHashedPasswords() {
  console.log('Generating hashed passwords...\n');

  const hashedUsers = [];

  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    hashedUsers.push({
      email: user.email,
      password: hashedPassword,
      userId: user.userId,
      createdAt: { $date: new Date('2024-01-01T00:00:00.000Z').toISOString() }
    });
    console.log(`✓ Hashed password for ${user.email}`);
  }

  // Tạo file JSON với format MongoDB
  const outputPath = path.join(__dirname, 'auth-service-users.json');
  const jsonContent = JSON.stringify(hashedUsers, null, 2);
  fs.writeFileSync(outputPath, jsonContent);
  
  console.log(`\n✅ Generated file: ${outputPath}`);
  console.log('\nYou can now import this file into MongoDB!');
}

generateHashedPasswords().catch(console.error);

