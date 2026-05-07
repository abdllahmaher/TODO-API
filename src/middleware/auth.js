// src/middleware/auth.js
const jwt = require('jsonwebtoken');
const AppError = require('../utils/appError');
const authorize = (req,res,next)=>{
  try {
  const authHeader = req.headers.authorization || req.headers.Authorization
  if(!authHeader){
    return next(new AppError(401,'Unauthorized'))
  }
  const parts = authHeader.split(' ')
  if(parts.length !== 2 || parts[0] !== 'Bearer'){
    return next(new AppError(401,'Invalid authorization header format'))
  }
  const token = parts[1]
  const decoded = jwt.verify(token, process.env.JWT_SECRET)//user: { id, email,username }
  req.user = decoded
  next()
  }
  catch (err) {
    console.error('Error authorizing ',err)
    if (err.name === 'JsonWebTokenError') {
      return next(new AppError(401, 'Invalid token'))
    } else if (err.name === 'TokenExpiredError') {
      return next(new AppError(401, 'Token expired'))
    }
    next(new AppError(500, 'Authorization error'))
  }
}
module.exports = authorize
