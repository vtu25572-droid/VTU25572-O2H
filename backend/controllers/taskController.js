const Task = require('../models/taskModel');

exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.getAll();
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    // Validation
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required.' });
    }

    if (!description || typeof description !== 'string' || description.trim().length < 20) {
      return res.status(400).json({ error: 'Description must be at least 20 characters long.' });
    }

    const validStatuses = ['Pending', 'In Progress', 'Completed'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Status must be Pending, In Progress, or Completed.' });
    }

    const newTask = await Task.create(title.trim(), description.trim(), status);
    res.status(201).json(newTask);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['Pending', 'In Progress', 'Completed'];
    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Status must be Pending, In Progress, or Completed.' });
    }

    // Check if task exists
    const task = await Task.getById(id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const updated = await Task.updateStatus(id, status);
    if (updated) {
      const updatedTask = await Task.getById(id);
      res.status(200).json(updatedTask);
    } else {
      res.status(400).json({ error: 'Failed to update status.' });
    }
  } catch (error) {
    console.error('Error updating task status:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if task exists
    const task = await Task.getById(id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found.' });
    }

    const deleted = await Task.delete(id);
    if (deleted) {
      res.status(200).json({ message: 'Task deleted successfully.' });
    } else {
      res.status(400).json({ error: 'Failed to delete task.' });
    }
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
