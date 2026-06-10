const taskModel = require('../model/task.model')

async function createTask(req,res){
  try{
  const{title, description, status, userId} = req.body
  if(!title || ! description){
    return res.status(400).json({
      message: "title and description are required"
    })
  }
  const tasks = await taskModel.create({
    title, description, status, userId
  })
    res.status(201).json({
    message: "task created successfully",
    tasks
  })
  }catch(err){
      res.status(400).json({
      message: "some error occured while creating task"
    })
  }
}

async function getTasks(req,res){
  try{
    const tasks = await taskModel.find()
    res.status(200).json({
      tasks
    })
  }catch(err){
    res.status(400).json({
      message: "error fetching tasks"
    })
  }
}

async function deleteTask(req, res){
  try{
    const tasks  = await taskModel.findByIdAndDelete(req.params.id)
    res.status(200).json({
      message: "deletes the task",
      tasks
    })
  }catch(err){
    res.status(400).json({
      message: "error deleting task"
    })
  }
}

async function changeStatus(req,res){
  try{
    const task = await taskModel.findById(req.params.id)
    if(!task){
      return res.status(404).json({
        message: "task not found"
      })
    }
    task.status = !task.status
    await task.save()
    res.status(200).json({
      message: "status updated",
      task
    })
  }catch(err){
    res.status(400).json({
      message: "error updating status"
    })
  }
}

module.exports = {createTask, getTasks, deleteTask, changeStatus}