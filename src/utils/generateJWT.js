const jwt = require('jsonwebtoken');
module.exports = {
 // payload = the data we want to crypt 
  generateJWT: async(payload) => {
    const token = await jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
    return token;
  }
}
