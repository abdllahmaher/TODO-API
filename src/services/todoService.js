// src/services/todoService.js
const Todo = require('../models/Todo.js')
const AppError = require('../utils/appError.js')
const {
  isValidId,
  isValidTodo,
} = require('../utils/validation.js')



const createTodo = async (todoData, userId) => {

  if (!isValidId(userId)) {
    throw new AppError(400, 'Invalid user ID')
  }
  const newTodo = await Todo.create({
    ...todoData,
    userId: userId
  })
  return newTodo
}

const updateTodo = async (id, todoData, userId) => {
  const title = todoData.title
  const description = todoData.description
  const updatedTodo = await Todo.findOneAndUpdate(
    { _id: id, userId: userId },
    { title, description },
    { new: true ,runValidators: true}
  );
  if (!updatedTodo) {
    throw new AppError(404, 'Todo not found')
  }
  await updatedTodo.save()
  return updatedTodo
}

const deleteTodo = async (id,userId) => {
  const deletedTodo = await Todo.findOneAndDelete({ _id: id, userId: userId })
  if (!deletedTodo) {
    throw new AppError(404, 'Todo not found')
  }
  return deletedTodo
}
//pagination and filtering can be added here in future
const getAllTodos = async (userId,page=1,limit=5) => {
  const skip = (page - 1) * limit
  let todos = await Todo.find({ userId: userId }).skip(skip).limit(limit)
  const total = await Todo.countDocuments({ userId });
  todos = todos || [];
  return {todos , total, page, limit}
}

const getTodo = async (id,userId) => {
  const todo = await Todo.findOne({ _id: id, userId: userId })
  if (!todo) {
    throw new AppError(404, 'Todo not found')
  }
  return todo
}

const toggleComplete = async (id,userId) => {
  const todo = await Todo.findOneAndUpdate({_id:id , userId: userId});
  if (!todo) {
    throw new AppError(404, 'Todo not found');
  }
  todo.completed = !todo.completed;
  await todo.save();
  return todo;
};

module.exports = {
  createTodo,
  updateTodo,
  deleteTodo,
  getAllTodos,
  getTodo,
  toggleComplete
}
