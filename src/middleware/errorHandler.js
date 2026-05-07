// src/middleware/errorHandler.js
const AppError = require('../utils/appError');
const mongoose = require('mongoose');

const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      status: 'fail',
      message: messages.join('. '),
    });
  }
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: err.statusText,
      message: err.message,
    });
  }
  return res.status(500).json({
    status: 'error',
    message: 'Something went wrong!',
  });
};

module.exports = errorHandler;
