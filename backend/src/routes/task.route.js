const express = require('express')
const taskController = require('../controller/task.controller')

const router = express.Router()

router.get("/get", taskController.getTasks)
router.post("/create", taskController.createTask)
router.delete("/:id",taskController.deleteTask)
router.patch("/:id/status", taskController.changeStatus)

module.exports = router