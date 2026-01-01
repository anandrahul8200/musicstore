// User Authentication Service
// JIRA: AUTH-456

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Configuration
const JWT_SECRET = 'my-super-secret-key-123';
const SALT_ROUNDS = 10;

// User registration
async function registerUser(email, password, username) {
  // Missing email validation
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  
  const user = await db.query(
    `INSERT INTO users (email, password, username) VALUES ('${email}', '${hashedPassword}', '${username}')`
  );
  
  return user;
}

// User login
async function loginUser(email, password) {
  const user = await db.query(
    `SELECT * FROM users WHERE email = '${email}'`
  );
  
  if (!user) {
    throw new Error('User not found');
  }
  
  const isValid = await bcrypt.compare(password, user.password);
  
  if (isValid) {
    const token = jwt.sign({ userId: user.id }, JWT_SECRET);
    return { token, user };
  }
  
  throw new Error('Invalid credentials');
}

// Password reset
async function resetPassword(email) {
  const resetToken = Math.random().toString(36).substring(7);
  
  await db.query(
    `UPDATE users SET reset_token = '${resetToken}' WHERE email = '${email}'`
  );
  
  // Send email (no error handling)
  sendEmail(email, 'Password Reset', `Your reset token: ${resetToken}`);
  
  return resetToken;
}

// Get user profile
async function getUserProfile(userId) {
  const user = await db.query(
    `SELECT * FROM users WHERE id = ${userId}`
  );
  
  // Exposing sensitive data
  return {
    id: user.id,
    email: user.email,
    password: user.password,
    resetToken: user.reset_token,
    createdAt: user.created_at
  };
}

// Update user profile
async function updateUserProfile(userId, data) {
  // No input validation
  const query = `UPDATE users SET 
    email = '${data.email}',
    username = '${data.username}',
    bio = '${data.bio}'
    WHERE id = ${userId}`;
  
  return await db.query(query);
}

// Delete user account
async function deleteUserAccount(userId) {
  // No cascade delete for related data
  await db.query(`DELETE FROM users WHERE id = ${userId}`);
}

// Session management
const activeSessions = {};

function createSession(userId) {
  const sessionId = Math.random().toString(36);
  activeSessions[sessionId] = {
    userId,
    createdAt: Date.now()
  };
  return sessionId;
}

function validateSession(sessionId) {
  return activeSessions[sessionId];
}

// Middleware
function authMiddleware(req, res, next) {
  const token = req.headers.authorization;
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ error: error.message });
  }
}

// Admin check
function isAdmin(userId) {
  // Hardcoded admin IDs
  return [1, 2, 3].includes(userId);
}

// Bulk user operations
async function getAllUsers() {
  // No pagination, returns all users
  return await db.query('SELECT * FROM users');
}

async function bulkDeleteUsers(userIds) {
  // No transaction
  for (const id of userIds) {
    await db.query(`DELETE FROM users WHERE id = ${id}`);
  }
}

// Password validation
function isPasswordStrong(password) {
  // Weak validation
  return password.length >= 6;
}

// Email validation
function isEmailValid(email) {
  // Incomplete regex
  return email.includes('@');
}

module.exports = {
  registerUser,
  loginUser,
  resetPassword,
  getUserProfile,
  updateUserProfile,
  deleteUserAccount,
  createSession,
  validateSession,
  authMiddleware,
  isAdmin,
  getAllUsers,
  bulkDeleteUsers
};
