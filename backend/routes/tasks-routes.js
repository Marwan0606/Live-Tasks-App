const express = require('express')
const router = express.Router();

const {
  getAllTasks, createTask, getTask, updateTask, deleteTask, correctCredentials
} = require('../controllers/tasks-controller.js')

router.get('/team/:teamId', getAllTasks)

router.post('/', createTask)

router.get('/:taskId', getTask)

router.patch('/:id', updateTask)

router.delete('/:id', deleteTask)

router.get('/', correctCredentials)

module.exports = router