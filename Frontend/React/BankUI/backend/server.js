let db;
let mongoClient;
// Authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }
  jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key', (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
}

// Admin-only middleware
function requireAdmin(req, res, next) {
  if (!req.user || req.user.accountType !== 'admin') {
    return res.status(403).json({ error: 'Admin access required' });
  }
  next();
}

const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
require('dotenv').config();
const password = "Blueblock1!";

const { MongoClient } = require('mongodb');
const mongoUri = process.env.MONGODB_URI;

async function connectMongo() {
  if (db) return db;
  mongoClient = new MongoClient(mongoUri);
  await mongoClient.connect();
  // Extract db name from URI if present, else fallback to 'bankappproj'
  const dbNameMatch = mongoUri.match(/mongodb(?:\+srv)?:\/\/[^/]+\/(\w+)/);
  const dbName = dbNameMatch && dbNameMatch[1] ? dbNameMatch[1] : 'bankappproj';
  db = mongoClient.db(dbName);
  return db;
}
const app = express();
const PORT = process.env.PORT || 3001;


// Middleware
app.use(cors());
app.use(express.json());


// REST API endpoint for accounts (MongoDB)
app.get('/api/accounts', async (req, res) => {
  try {
    const db = await connectMongo();
    const accounts = await db.collection('accounts').find({}).toArray();
    res.json(accounts);
  } catch (error) {
    console.error('Accounts fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// REST API endpoint for transactions (MongoDB)
app.get('/api/transactions', async (req, res) => {
  try {
    const db = await connectMongo();
    const transactions = await db.collection('transactions').find({}).toArray();
    res.json(transactions);
  } catch (error) {
    console.error('Transactions fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});


// (Authentication middleware and other logic continues here...)

// Get all users (admin only)
app.get('/api/users', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const users = await query(
      'SELECT id, username, password_hash, account_type, created_at FROM users ORDER BY created_at DESC'
    );

    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create a user (admin only)
app.post('/api/users', authenticateToken, requireAdmin, [
  body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('accountType').isIn(['admin', 'user']).withMessage('Invalid account type')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password, accountType } = req.body;

    const db = await connectMongo();
    const users = db.collection('users');
    const existingUser = await users.findOne({ username });
    if (existingUser) {
      return res.status(409).json({ error: 'Username already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await users.insertOne({
      username,
      password_hash: passwordHash,
      account_type: accountType,
      created_at: new Date(),
      updated_at: new Date()
    });
    res.status(201).json({ message: 'User created successfully', userId: result.insertedId });
  } catch (error) {
    console.error('Admin create user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user (admin only)
app.put('/api/users/:id', authenticateToken, requireAdmin, [
  body('username').optional().isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
  body('accountType').optional().isIn(['admin', 'user']).withMessage('Invalid account type')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { username, accountType } = req.body;

    // Check if user exists
    const existingUsers = await query(
      'SELECT id FROM users WHERE id = ?',
      [id]
    );

    if (existingUsers.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Check if new username conflicts (if changing username)
    if (username) {
      const conflictingUsers = await query(
        'SELECT id FROM users WHERE username = ? AND id != ?',
        [username, id]
      );

      if (conflictingUsers.length > 0) {
        return res.status(409).json({ error: 'Username already exists' });
      }
    }

    // Update user
    const updateFields = [];
    const updateValues = [];

    if (username) {
      updateFields.push('username = ?');
      updateValues.push(username);
    }

    if (accountType) {
      updateFields.push('account_type = ?');
      updateValues.push(accountType);
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    updateValues.push(id);

    await run(
      `UPDATE users SET ${updateFields.join(', ')} WHERE id = ?`,
      updateValues
    );

    res.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete user (admin only)
app.delete('/api/users/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting self
    if (parseInt(id) === req.user.id) {
      return res.status(400).json({ error: 'Cannot delete your own account' });
    }

    // Check if user exists
    const existingUsers = await query(
      'SELECT id FROM users WHERE id = ?',
      [id]
    );

    if (existingUsers.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Delete user
    await run('DELETE FROM users WHERE id = ?', [id]);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Initialize database and start server
connectMongo().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}).catch((error) => {
  console.error('Failed to initialize database:', error);
  process.exit(1);
});