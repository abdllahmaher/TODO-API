// src/routes/auth.js
const express = require('express')
const authController = require('../controllers/authController.js')
const {
  validateCreateUser,
  valiateLoginUser
} = require('../middleware/validation.js')

const router = express.Router()

router.post('/register',validateCreateUser,authController.register)
router.post('/login',valiateLoginUser,authController.login)

module.exports = router
