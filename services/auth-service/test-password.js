// Script để test password hash
const bcrypt = require('bcryptjs');

const testPassword = 'password123';
const hashFromJSON = '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy';

async function test() {
  console.log('Testing password hash...\n');
  
  // Test 1: Hash password mới
  const newHash = await bcrypt.hash(testPassword, 10);
  console.log('1. New hash:', newHash);
  
  // Test 2: So sánh với hash từ JSON
  const match = await bcrypt.compare(testPassword, hashFromJSON);
  console.log('2. Hash from JSON matches password123:', match);
  
  // Test 3: So sánh với hash mới
  const matchNew = await bcrypt.compare(testPassword, newHash);
  console.log('3. New hash matches password123:', matchNew);
  
  if (!match) {
    console.log('\n⚠️  Hash từ JSON không khớp với password123!');
    console.log('Cần tạo lại hash hoặc đổi password.');
  } else {
    console.log('\n✅ Hash từ JSON đúng!');
  }
}

test().catch(console.error);

