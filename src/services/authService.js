// src/services/authService.js
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const User = require('../models/User.js')
const AppError = require('../utils/appError.js')
const { generateJWT } = require('../utils/generateJWT.js')
const {
  isValidEmail,
  isStrongPassword,
  isValidUserName,
  isValidUser
} = require('../utils/validation.js')

const register = async (userData) => {
  const {username, email, password } = userData
  if (!isValidUserName(username)) {
    throw new AppError(400, 'Invalid username. It should be 3-30 characters long and can contain letters, numbers, and underscores.');
  }

  if (!isValidEmail(email)) {
    throw new AppError(400, 'Invalid email format.');
  }
  if (!isStrongPassword(password)) {
    throw new AppError(400, 'Password must be at least 8 characters long and include uppercase letters, lowercase letters, numbers, and special characters.');
  }
  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    throw new AppError(409, 'Email already in use.', 'Conflict');
  }
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    throw new AppError(409, 'Username taken.', 'Conflict');
  }
  const newUser = new User({ username, email, password });
  await newUser.save();
  const token = await generateJWT({ id: newUser._id, email: newUser.email, role: newUser.role });
  newUser.token = token
  return { token, user: { email: newUser.email, username: newUser.username, id: newUser._id } };
}

const login = async (userData) => {
  const { email, password } = userData;
  if (!isValidEmail(email)) {
    throw new AppError(400, 'Invalid email format.');
  }
  const user =await User.findOne({ email })
  if (!user) {
    throw new AppError(401, 'Invalid email or password')
  }
  const comparePassword = await bcrypt.compare(password, user.password)
  if (!comparePassword) {
    throw new AppError(401, 'Invalid email or password');
  }
  const token = await generateJWT({
    email: user.email,
    username: user.username,
    id: user._id
  });
  user.token = token
  return { token, user: { email: user.email, username: user.username, id: user._id } };
}

module.exports = {
  register,
  login
}
