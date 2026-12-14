const Task = require("../models/Task");

const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const createTask = async (req, res) => {
  try {
    const newTask = await Task.create({
      title: req.body.title,
      difficulty: req.body.difficulty
    });
    res.status(201).json(newTask);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};
const updateTask = async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};
const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(
      req.params.id
    );

    res.json("Your task is deleted");
  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};
module.exports = { getTasks, createTask, updateTask, deleteTask };