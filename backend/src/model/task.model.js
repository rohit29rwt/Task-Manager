const mongoose = require('mongoose')

const taskSchema = new mongoose.Schema({
  title:{
    type: String,
    required: true,
  },
  description:{
    type: String,
  },
  status:{
    type: Boolean,
    default: false,
  }
})

const taskModel = mongoose.model("taskModel", taskSchema)

module.exports = taskModel