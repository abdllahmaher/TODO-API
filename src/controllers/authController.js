// src/controllers/authController.js
const authService = require('../services/authService.js');
const asyncWrapper = require('../middleware/asyncWrapper.js')

const register = asyncWrapper(async (req, res) => {
  const userData = req.body;
  const user = await authService.register(userData);
  return res.status(201).json({
    status: 'success',
    data: user
  })
});

const login = asyncWrapper(async (req, res) => {
  const userData = req.body
  const user = await authService.login(userData)
  return res.status(200).json({
    status: 'success',
    data: user
  })
});

module.exports={
register,
login
}


