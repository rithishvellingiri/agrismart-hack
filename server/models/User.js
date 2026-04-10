const mongoose = require('mongoose');
const crypto = require('crypto');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  location: { type: String },
  landSize: { type: Number },
  soilType: { type: String },
  createdAt: { type: Date, default: Date.now }
});

// Simple hashing using crypto
const hashPassword = (password) => {
  return crypto.createHash('sha256').update(password).digest('hex');
};

// Hash password before saving
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  try {
    console.log('Attempting to hash password with native crypto...');
    if (typeof this.password !== 'string') {
        throw new Error('Password must be a string, got ' + (typeof this.password));
    }
    this.password = hashPassword(this.password);
    console.log('Password hashed successfully.');
  } catch (err) {
    console.error('Password hashing failed CRITICAL:', err.message);
    throw err;
  }
});

// Compare password
userSchema.methods.comparePassword = function(candidatePassword) {
  return this.password === hashPassword(candidatePassword);
};

module.exports = mongoose.model('User', userSchema);
