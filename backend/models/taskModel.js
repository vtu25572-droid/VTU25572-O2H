const db = require('../config/db');

const Task = {
  getAll: async () => {
    const [rows] = await db.query('SELECT * FROM tasks ORDER BY created_at DESC');
    return rows;
  },

  create: async (title, description, status) => {
    const [result] = await db.query(
      'INSERT INTO tasks (title, description, status) VALUES (?, ?, ?)',
      [title, description, status]
    );
    return { id: result.insertId, title, description, status, created_at: new Date() };
  },

  updateStatus: async (id, status) => {
    const [result] = await db.query(
      'UPDATE tasks SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  },

  delete: async (id) => {
    const [result] = await db.query('DELETE FROM tasks WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  getById: async (id) => {
    const [rows] = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    return rows.length > 0 ? rows[0] : null;
  }
};

module.exports = Task;
