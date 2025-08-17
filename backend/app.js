require('dotenv').config()

const express = require('express')
const app = express()
const path = require('path')

const tasks = require('./routes/tasks-routes.js')

const workspace = require('./routes/workspace-routes.js')

const database = require('./db/connect.js')

//app.use(express.static('./public'))

app.use(express.json())

app.use('/', express.static(path.join(__dirname, '../frontend')));

app.use('/api/v1/tasks', tasks)

app.use('/api/v1/workspace', workspace)



const port = process.env.PORT || 3006

const start = async ()=>{
  try {
    await database(process.env.MONGO_URI)
    app.listen(port, console.log(`server is listening on port ${port}...`))
  } catch (error) {
    console.log(error)
  }
}

start();