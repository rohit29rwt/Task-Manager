const express = require('express')
const taskRoute = require('./routes/task.route')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/tasks",taskRoute)

module.exports = app