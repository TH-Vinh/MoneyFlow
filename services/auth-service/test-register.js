// Script để test register API
const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/moneyflow_auth';

async function testRegister() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB\n');

    // Test data
    const testEmail = 'test@example.com';
    const testPassword = 'password123';

    console.log('Testing register with:');
    console.log(`  Email: ${testEmail}`);
    console.log(`  Password: ${testPassword}\n`);

    // Make HTTP request
    const http = require('http');
    const data = JSON.stringify({
      email: testEmail,
      password: testPassword
    });

    const options = {
      hostname: 'localhost',
      port: 3001,
      path: '/api/auth/register',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = http.request(options, (res) => {
      let responseData = '';

      res.on('data', (chunk) => {
        responseData += chunk;
      });

      res.on('end', () => {
        console.log(`Status Code: ${res.statusCode}`);
        console.log('Response:', responseData);
        
        if (res.statusCode === 201) {
          console.log('\n✅ Register successful!');
        } else {
          console.log('\n❌ Register failed!');
        }
        
        process.exit(0);
      });
    });

    req.on('error', (error) => {
      console.error('Request error:', error);
      process.exit(1);
    });

    req.write(data);
    req.end();

  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

testRegister();

