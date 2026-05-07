//src/utils/appError.js
const {STATUS_TEXTS} = require('./statusText.js')
class AppError extends Error {
    constructor(statusCode, message, statusText) {
        super(typeof message === 'string' ? message : JSON.stringify(message));
        this.statusCode  = statusCode;
        this.statusText  = statusText || STATUS_TEXTS[statusCode] || 'Error'; 
        Error.captureStackTrace(this, this.constructor); 
    }
}
module.exports = AppError;
