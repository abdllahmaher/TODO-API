const bcrypt = require('bcryptjs');  
const mongoose = require('mongoose')
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Too short username'],
    maxlength: [20, 'Too long username'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase:true,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Too short password'],
  },
},{
  timestamps: true
})
UserSchema.pre('save', async function(){
  if(!this.isModified('password')) return
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
});
module.exports = mongoose.model('User', UserSchema)


