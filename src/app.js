const express = require('express')
const dotenv = require('dotenv')
const swaggerUi = require('swagger-ui-express')
const yaml = require('yamljs')
dotenv.config()

const connectDB = require('./config/db.js')
const errorHandler = require('./middleware/errorHandler.js')
const cors = require('cors')
const helmet = require('helmet')
const rateLimit = require('express-rate-limit')

const app = express()

// Load Swagger YAML
const swaggerDocument = yaml.load('./swagger.yaml')

// Swagger UI setup
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'TODO API Documentation'
}))

app.use(helmet())

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: 'Too many requests from this IP, please try again later.'
})

app.use(limiter)

app.use(express.json())
app.use(cors())


const todoRouter = require('./routes/todos.js')
const authRouter = require('./routes/auth.js')

app.use('/todos',todoRouter)
app.use('/auth',authRouter)

app.use(errorHandler)

  connectDB()

module.exports = app
