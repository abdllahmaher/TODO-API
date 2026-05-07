// src/routes/todos.js

const express = require('express')
const todoController = require('../controllers/todoController.js')
const authorize = require('../middleware/auth.js')
const {
  validateCreateTodo,
  validateUpdateTodo,
  validateId
} = require('../middleware/validation.js')
const router = express.Router()
router.use(authorize)
router.route('/')
  .post(validateCreateTodo,todoController.createTodo)
  .get(todoController.getAllTodos)
router.route('/:id')
  .get(validateId,todoController.getTodo)
  .delete(validateId,todoController.deleteTodo)
  .put(validateId,validateUpdateTodo,todoController.updateTodo)
  .patch(validateId,todoController.toggleComplete)

module.exports = router
