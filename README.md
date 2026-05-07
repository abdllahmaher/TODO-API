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

## API Endpoints

- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/todos` - Get all todos
- `POST /api/todos` - Create todo
- `PUT /api/todos/:id` - Update todo
- `DELETE /api/todos/:id` - Delete todo