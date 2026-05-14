const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const runTest = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/alumni_test');
    console.log("Connected");
    
    const User = require('./models/User');
    
    console.log("Trying to create...");
    await User.create({
      name: 'Test',
      email: 'testx@test.com',
      password: 'password',
      role: 'student'
    });
    console.log("Created successfully");
    process.exit(0);
  } catch (err) {
    console.error("ERROR CAUGHT:");
    console.error(err.stack);
    process.exit(1);
  }
};

runTest();
