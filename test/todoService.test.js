const {
  createTodo,
  updateTodo,
  deleteTodo,
  getAllTodos,
  getTodo,
  toggleComplete
} = require('../src/services/todoService.js');
const Todo = require('../src/models/Todo.js');
const { isValidId } = require('../src/utils/validation.js');

jest.mock('../src/models/Todo.js');
jest.mock('../src/utils/validation.js');

describe('todoService', () => {
  let mockTodo;

  beforeEach(() => {
    jest.clearAllMocks();
    isValidId.mockReturnValue(true);
    mockTodo = {
      _id: 'mocked_todo_id',
      title: 'Test Todo',
      description: 'This is a test todo',
      completed: false,
      userId: 'mocked_user_id',
      save: jest.fn().mockResolvedValue(true)
    };
  });

  describe('createTodo', () => {
    it('should create a todo successfully', async () => {
      Todo.create = jest.fn().mockResolvedValue(mockTodo);

      const res = await createTodo(
        { title: mockTodo.title, description: mockTodo.description },
        mockTodo.userId
      );

      expect(res).toMatchObject({
        title: mockTodo.title,
        description: mockTodo.description,
        userId: mockTodo.userId
      });
      expect(Todo.create).toHaveBeenCalledWith({
        title: mockTodo.title,
        description: mockTodo.description,
        userId: mockTodo.userId
      });
    });

    it('should throw Invalid user ID when userId is invalid', async () => {
      isValidId.mockReturnValue(false);

      await expect(createTodo({ title: mockTodo.title }, 'invalid_id'))
        .rejects.toThrow('Invalid user ID');
      expect(Todo.create).not.toHaveBeenCalled();
    });
  });

  describe('updateTodo', () => {
    const updateData = { title: 'Updated Todo', description: 'Updated description' };

    it('should update a todo successfully', async () => {
      Todo.findOneAndUpdate = jest.fn().mockResolvedValue({ ...mockTodo, ...updateData });

      const res = await updateTodo(mockTodo._id, updateData, mockTodo.userId);

      expect(res).toMatchObject(updateData);
      expect(Todo.findOneAndUpdate).toHaveBeenCalledWith(
        { _id: mockTodo._id, userId: mockTodo.userId },
        { title: updateData.title, description: updateData.description },
        { new: true, runValidators: true }
      );
    });

    it('should throw Todo not found when todo does not exist', async () => {
      Todo.findOneAndUpdate = jest.fn().mockResolvedValue(null);

      await expect(updateTodo(mockTodo._id, updateData, mockTodo.userId))
        .rejects.toThrow('Todo not found');
    });
  });

  describe('deleteTodo', () => {
    it('should delete a todo successfully', async () => {
      Todo.findOneAndDelete = jest.fn().mockResolvedValue(mockTodo);

      const res = await deleteTodo(mockTodo._id, mockTodo.userId);

      expect(res).toMatchObject(mockTodo);
      expect(Todo.findOneAndDelete).toHaveBeenCalledWith({
        _id: mockTodo._id,
        userId: mockTodo.userId
      });
    });

    it('should throw Todo not found when todo does not exist', async () => {
      Todo.findOneAndDelete = jest.fn().mockResolvedValue(null);

      await expect(deleteTodo(mockTodo._id, mockTodo.userId))
        .rejects.toThrow('Todo not found');
    });
  });

  describe('getAllTodos', () => {
    let mockQuery;

    beforeEach(() => {
      mockQuery = {
        skip: jest.fn().mockReturnThis(),
        limit: jest.fn().mockResolvedValue([mockTodo])
      };
      Todo.find = jest.fn().mockReturnValue(mockQuery);
      Todo.countDocuments = jest.fn().mockResolvedValue(1);
    });

    it('should return paginated todos for a user', async () => {
      const res = await getAllTodos(mockTodo.userId, 1, 5);

      expect(res).toEqual({ todos: [mockTodo], total: 1, page: 1, limit: 5 });
      expect(Todo.find).toHaveBeenCalledWith({ userId: mockTodo.userId });
    });

    it('should use default pagination values when not provided', async () => {
      await getAllTodos(mockTodo.userId);

      expect(mockQuery.skip).toHaveBeenCalledWith(0);
      expect(mockQuery.limit).toHaveBeenCalledWith(5);
    });

    it('should return empty array when no todos exist', async () => {
      mockQuery.limit = jest.fn().mockResolvedValue([]);
      Todo.countDocuments = jest.fn().mockResolvedValue(0);

      const res = await getAllTodos(mockTodo.userId, 1, 5);

      expect(res.todos).toEqual([]);
      expect(res.total).toBe(0);
    });
  });

  describe('getTodo', () => {
    it('should return a todo by id', async () => {
      Todo.findOne = jest.fn().mockResolvedValue(mockTodo);

      const res = await getTodo(mockTodo._id, mockTodo.userId);

      expect(res).toMatchObject(mockTodo);
      expect(Todo.findOne).toHaveBeenCalledWith({
        _id: mockTodo._id,
        userId: mockTodo.userId
      });
    });

    it('should throw Todo not found when todo does not exist', async () => {
      Todo.findOne = jest.fn().mockResolvedValue(null);

      await expect(getTodo(mockTodo._id, mockTodo.userId))
        .rejects.toThrow('Todo not found');
    });
  });

  describe('toggleComplete', () => {
    it('should toggle completion from false to true', async () => {
      const todo = { ...mockTodo, completed: false, save: jest.fn().mockResolvedValue(true) };
      Todo.findOneAndUpdate = jest.fn().mockResolvedValue(todo);

      const res = await toggleComplete(mockTodo._id, mockTodo.userId);

      expect(res.completed).toBe(true);
      expect(todo.save).toHaveBeenCalled();
    });

    it('should toggle completion from true to false', async () => {
      const todo = { ...mockTodo, completed: true, save: jest.fn().mockResolvedValue(true) };
      Todo.findOneAndUpdate = jest.fn().mockResolvedValue(todo);

      const res = await toggleComplete(mockTodo._id, mockTodo.userId);

      expect(res.completed).toBe(false);
    });

    it('should throw Todo not found when todo does not exist', async () => {
      Todo.findOneAndUpdate = jest.fn().mockResolvedValue(null);

      await expect(toggleComplete(mockTodo._id, mockTodo.userId))
        .rejects.toThrow('Todo not found');
    });
  });
});
