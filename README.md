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

- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo
