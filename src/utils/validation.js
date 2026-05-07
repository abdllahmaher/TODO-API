// src/utils/validation.js
const mongoose = require('mongoose');
const isValidId = (id) => {
  return mongoose.Types.ObjectId.isValid(id);
};
//----User Validations ---------------
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
const isStrongPassword = (password) => {
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);
  return hasUpper && hasNumber && hasSpecial;
};
const isValidUserName = (username) => {
  return typeof username === 'string' && username.length >= 3 && username.length <= 30;
};
const isValidUser = (user) => {
  return isValidUserName(user.username) &&
    isStrongPassword(user.password) &&
    isValidEmail(user.email);
};
const isValidTodo = (todo) => {
  return typeof todo.title === 'string' && todo.title.trim() !== '' &&
    typeof todo.description === 'string' && todo.description.trim() !== '' 
};

module.exports = {
  isValidId,
  isValidEmail,
  isStrongPassword,
  isValidUserName,
  isValidTodo,
  isValidUser
}
