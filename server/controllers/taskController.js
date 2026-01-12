const Task = require("../models/Task");

/**
 * GET all tasks (already added)
 */
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/**
 * CREATE task (already added)
 */
exports.createTask = async (req, res) => {
  try {
    const task = await Task.create({
      title: req.body.title,
      completed: false,
      userId: req.userId,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: "Task not created" });
  }
};

/**
 * UPDATE task ✅
 */
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId }, // ownership check
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json(task);
  } catch (err) {
    res.status(400).json({ message: "Task not updated" });
  }
};

/**
 * DELETE task ✅
 */
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId, // ownership check
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: "Task not deleted" });
  }
};
