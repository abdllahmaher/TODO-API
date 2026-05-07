// src/models/Todo.js
const mongoose = require('mongoose')
const TodoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: false
  },
  completed: {
    type: Boolean,
    default: false
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    immutable: true,
    index: true   }
}, { timestamps: true })

module.exports = mongoose.model('Todo', TodoSchema)
