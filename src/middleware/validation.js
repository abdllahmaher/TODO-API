// src/middleware/validation.js
const { body,param, validationResult } = require('express-validator');
const AppError = require('../utils/appError.js')
const { isValidId } = require('../utils/validation.js')

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map(e => e.msg).join(', ');
    // const messages = errors.array().map(e => e.msg);
    return next(new AppError(400, messages));
  }
  next();
};

const validateCreateUser = [
  body('username')
    .notEmpty().withMessage('Username is required')
    .isString().withMessage('Username must be a string')
    .isLength({ min: 3, max: 30 }).withMessage('Username must be between 3 and 30 characters'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isString().withMessage('Password must be a string')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('email')
    .isEmail()
    .withMessage('Invalid email address'),
  handleValidationErrors
];

const valiateLoginUser = [
  // body('username')
  //   .notEmpty().withMessage('Username is required')
  //   .isString().withMessage('Username must be a string'),
  body('email')
    .isEmail()
    .withMessage('Invalid email address'),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isString().withMessage('Password must be a string'),
  handleValidationErrors
];
//todos validation:
const validateCreateTodo = [
  body('title')
    .notEmpty().withMessage('Title is required')
    .isString().withMessage('Title must be a string'),
  body('description')
    .optional()
    .isString().withMessage('Description must be a string'),
  body('completed')
    .optional()
    .isBoolean().withMessage('Completed must be a boolean'),
  handleValidationErrors
];
const validateUpdateTodo = [
  body('title')
    .optional()
    .isString().withMessage('Title must be a string'),
  body('description')
    .optional()
    .isString().withMessage('Description must be a string'),
  body('completed')
    .optional()
    .isBoolean().withMessage('Completed must be a boolean'),
  handleValidationErrors
];
const validateId = [
  param('id')
    .custom(isValidId)
    .withMessage('Invalid id format'),
  handleValidationErrors
];
module.exports = {
  validateCreateUser,
  valiateLoginUser,
  validateCreateTodo,
  validateUpdateTodo,
  validateId
};
