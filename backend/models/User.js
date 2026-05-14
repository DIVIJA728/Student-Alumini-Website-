const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'alumni', 'staff'], default: 'student' },
  // Additional Profile Details
  batchYear: { type: Number },
  department: { type: String },
  skills: [{ type: String }],
  bio: { type: String },
  linkedIn: { type: String },
  currentWorkplace: {
    companyName: { type: String },
    role: { type: String },
    location: { type: String },
    joiningYear: { type: Number }
  },
  previousWorkplaces: [{
    companyName: { type: String },
    role: { type: String },
    location: { type: String },
    joiningYear: { type: Number }
  }],
  resumeUrl: { type: String }
}, { timestamps: true });

// Password hashing middleware
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match password methodology
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;
