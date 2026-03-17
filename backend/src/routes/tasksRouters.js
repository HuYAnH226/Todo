const express = require("express");
const router = express.Router();
const { getAllTasks } = require("../controllers/tasksControllers");
const { createTask } = require("../controllers/tasksControllers");
const { updateTask } = require("../controllers/tasksControllers");
const { deleteTask } = require("../controllers/tasksControllers");

router.get("/", getAllTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

module.exports = router;
