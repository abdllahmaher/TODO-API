const { register, login } = require('../src/services/authService.js');
const User = require('../src/models/User.js');
const { generateJWT } = require('../src/utils/generateJWT.js');
const bcrypt = require('bcryptjs');

// Mock dependencies 
jest.mock('../src/models/User.js');
jest.mock('../src/utils/generateJWT.js');
jest.mock('bcryptjs');

describe('authService', () => {
  let mockUser;
  
  beforeEach(() => {
    jest.clearAllMocks();
    mockUser = {
      _id: 'mocked_user_id',
      email: 'testmail@gmail.com',
      username: 'testuser',
      role: 'user',
      password: 'hashed_password',
      save: jest.fn().mockResolvedValue(true)
    };
  });

  describe('register', () => {
    const validUser = {
      username: "testuser",
      password: "Testpass@123",
      email: "testmail@gmail.com"
    };

    it('should register user successfully', async () => {
      User.findOne.mockResolvedValue(null);
      User.mockImplementation(() => mockUser);
      generateJWT.mockResolvedValue('mocked_token');

      const result = await register(validUser);

      expect(result).toHaveProperty('token', 'mocked_token');
      expect(result.user).toMatchObject({
        email: validUser.email,
        username: validUser.username
      });
    });

    it('should fail when username is missing', async () => {
      const { username, ...invalidUser } = validUser;
      await expect(register(invalidUser)).rejects.toThrow('Invalid username');
    });

    it('should fail when email is missing', async () => {
      const { email, ...invalidUser } = validUser;
      await expect(register(invalidUser)).rejects.toThrow('Invalid email');
    });

    it('should fail when password is weak', async () => {
      await expect(register({ ...validUser, password: 'weak' }))
        .rejects.toThrow('Password must be at least 8 characters');
    });

    it('should fail when email already exists', async () => {
      User.findOne.mockResolvedValue(mockUser);
      await expect(register(validUser)).rejects.toThrow('Email already in use');
    });
  });

  describe('login', () => {
    const validCredentials = {
      email: "testmail@gmail.com",
      password: "Testpass@123"
    };

    it('should login successfully', async () => {
      User.findOne.mockResolvedValue(mockUser);
      bcrypt.compare.mockResolvedValue(true);
      generateJWT.mockResolvedValue('mocked_token');

      const result = await login(validCredentials);

      expect(result).toHaveProperty('token', 'mocked_token');
      expect(result.user).toMatchObject({
        email: validCredentials.email,
        username: 'testuser'
      });
    });

    it('should fail when user not found', async () => {
      User.findOne.mockResolvedValue(null);
      await expect(login(validCredentials)).rejects.toThrow('Invalid email or password');
    });

    it('should fail when password is wrong', async () => {
      User.findOne.mockResolvedValue(mockUser);
      bcrypt.compare.mockResolvedValue(false);
      await expect(login(validCredentials)).rejects.toThrow('Invalid email or password');
    });

    it('should fail with invalid email format', async () => {
      await expect(login({ ...validCredentials, email: 'invalid' }))
        .rejects.toThrow('Invalid email format');
    });
  });
});
