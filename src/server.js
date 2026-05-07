const app = require('./app.js')

const PORT= process.env.PORT || 5000
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Local: http://localhost:${PORT}`);
    console.log(`Network: http://192.168.1.8:${PORT}`);
  });

