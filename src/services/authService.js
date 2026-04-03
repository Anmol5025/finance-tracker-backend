const jwt = require('jsonwebtoken');
const User = require('../models/User');

class AuthService {
  generateToken(id) {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE
    });
  }

  async register(userData) {
    const user = await User.create(userData);
    const token = this.generateToken(user._id);
    
    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      }
    };
  }

  async login(email, password) {
    const user = await User.findOne({ email }).select('+password');
    
    if (!user || !(await user.comparePassword(password))) {
      throw new Error('Invalid credentials');
    }

    if (user.status === 'inactive') {
      throw new Error('Account is inactive');
    }

    const token = this.generateToken(user._id);
    
    return {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      }
    };
  }
}

module.exports = new AuthService();
