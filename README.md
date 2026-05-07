# TODO API

A RESTful API for managing todos with authentication.

## Setup

```bash
npm install
```

## Environment Variables

Create `.env` file:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/todo-api
JWT_SECRET=your-secret-key
```

## Run

```bash
npm start
```

## Project Structure

```
TODO-API/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── todoController.js
│   ├── middleware/
│   │   ├── asyncWrapper.js
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── validation.js
│   ├── models/
│   │   ├── Todo.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── todos.js
│   ├── services/
│   │   ├── authService.js
│   │   └── todoService.js
│   ├── utils/
│   │   ├── appError.js
│   │   ├── generateJWT.js
│   │   ├── statusText.js
│   │   └── validation.js
│   ├── app.js
│   └── server.js
└── test/
    ├── authService.test.js
    └── todoService.test.js
```

## API Endpoints

- `POST /auth/register` - Register
- `POST /auth/login` - Login
- `GET /todos` - Get all todos
- `POST /todos` - Create todo
- `PUT /todos/:id` - Update todo
- `DELETE /todos/:id` - Delete todo
  
#### The API will be available at `http://localhost:${PORT}` and Swagger docs at `http://localhost:${PORT}/api-docs`.
