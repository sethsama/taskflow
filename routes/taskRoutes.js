const express = require("express");
const router = express.Router();
const validateTask = require("../middleware/validateTask");

const { getTasks, createTask, updateTask, deleteTask } = require("../controllers/taskController");

router.get("/", getTasks);
router.post("/", validateTask, createTask);
router.patch("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;