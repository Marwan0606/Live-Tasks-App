const express = require('express')
const router = express.Router();

const {
  getWork, createWork
} = require('../controllers/workspace.js')

router.get('/:teamId', getWork)

router.post('/', createWork)

module.exports = router