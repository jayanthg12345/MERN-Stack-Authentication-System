// controllers/itemController.js
const db = require('../config/db');

// @desc    Get all items for logged-in user
// @route   GET /api/items
const getItems = async (req, res, next) => {
  try {
    const [items] = await db.query(
      'SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ success: true, count: items.length, items });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single item
// @route   GET /api/items/:id
const getItem = async (req, res, next) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    res.json({ success: true, item: rows[0] });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new item
// @route   POST /api/items
const createItem = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: 'Title is required' });
    }

    const validStatuses = ['active', 'pending', 'completed'];
    const itemStatus = validStatuses.includes(status) ? status : 'active';

    const [result] = await db.query(
      'INSERT INTO items (user_id, title, description, status) VALUES (?, ?, ?, ?)',
      [req.user.id, title, description || null, itemStatus]
    );

    const [newItem] = await db.query('SELECT * FROM items WHERE id = ?', [result.insertId]);

    res.status(201).json({ success: true, message: 'Item created', item: newItem[0] });
  } catch (error) {
    next(error);
  }
};

// @desc    Update item
// @route   PUT /api/items/:id
const updateItem = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    const [existing] = await db.query(
      'SELECT * FROM items WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    const validStatuses = ['active', 'pending', 'completed'];
    const updatedTitle = title || existing[0].title;
    const updatedDesc = description !== undefined ? description : existing[0].description;
    const updatedStatus = validStatuses.includes(status) ? status : existing[0].status;

    await db.query(
      'UPDATE items SET title = ?, description = ?, status = ? WHERE id = ? AND user_id = ?',
      [updatedTitle, updatedDesc, updatedStatus, req.params.id, req.user.id]
    );

    const [updated] = await db.query('SELECT * FROM items WHERE id = ?', [req.params.id]);

    res.json({ success: true, message: 'Item updated', item: updated[0] });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
const deleteItem = async (req, res, next) => {
  try {
    const [existing] = await db.query(
      'SELECT id FROM items WHERE id = ? AND user_id = ?',
      [req.params.id, req.user.id]
    );

    if (existing.length === 0) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    await db.query('DELETE FROM items WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);

    res.json({ success: true, message: 'Item deleted' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/stats
const getStats = async (req, res, next) => {
  try {
    const [total] = await db.query(
      'SELECT COUNT(*) as count FROM items WHERE user_id = ?',
      [req.user.id]
    );
    const [active] = await db.query(
      "SELECT COUNT(*) as count FROM items WHERE user_id = ? AND status = 'active'",
      [req.user.id]
    );
    const [pending] = await db.query(
      "SELECT COUNT(*) as count FROM items WHERE user_id = ? AND status = 'pending'",
      [req.user.id]
    );
    const [completed] = await db.query(
      "SELECT COUNT(*) as count FROM items WHERE user_id = ? AND status = 'completed'",
      [req.user.id]
    );

    res.json({
      success: true,
      stats: {
        total: total[0].count,
        active: active[0].count,
        pending: pending[0].count,
        completed: completed[0].count,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getItems, getItem, createItem, updateItem, deleteItem, getStats };
