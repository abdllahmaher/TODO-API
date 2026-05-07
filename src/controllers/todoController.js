// src/controllers/todoController.js
const asyncWrapper = require('../middleware/asyncWrapper.js')
const todoService = require('../services/todoService.js')


const createTodo = asyncWrapper(async (req, res) => {
  const todoData = req.body
  const userId = req.user.id
  const todo = await todoService.createTodo(todoData, userId)
  return res.status(201).json({
    status: 'success',
    data: todo
  })
})

const updateTodo = asyncWrapper(async (req, res) => {
  const id = req.params.id
  const todoData = req.body
  const userId = req.user.id
  const updatedTodo =await todoService.updateTodo(id, todoData, userId)
  return res.status(200).json({
    status: 'success',
    data: updatedTodo
  })
})

const deleteTodo = asyncWrapper(async (req, res) => {
  const id = req.params.id
  const userId = req.user.id
  const deletedTodo =await todoService.deleteTodo(id, userId)
  return res.status(204).json({
    status: 'success',
    data: deletedTodo
  })
})

const getAllTodos = asyncWrapper(async (req, res) => {
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 5
  const userId = req.user.id
  const todos = await todoService.getAllTodos(userId, page, limit)
  return res.status(200).json({
    status: 'success',
    data: todos,
    total: todos.total,
    page: todos.page,
    limit: todos.limit
  })
})

const getTodo = asyncWrapper(async (req, res) => {
  const id = req.params.id
  const userId = req.user.id
  const post = await todoService.getTodo(id, userId)
  return res.status(200).json({
    status: 'success',
    data: post
  })
})

const toggleComplete = asyncWrapper(async (req, res) => {
  const id = req.params.id
  const userId = req.user.id
  const updatedTodo = await todoService.toggleComplete(id, userId)
  return res.status(200).json({
    status: 'success',
    data: updatedTodo
  })
})



module.exports = {
  createTodo,
  getAllTodos,
  getTodo,
  deleteTodo,
  updateTodo,
  toggleComplete
}
