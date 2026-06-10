import React from 'react'
import axios from 'axios'

const Taskcard = ({task, getTasks}) => {

  const deleteTask =async ()=>{
    await axios.delete(`http://localhost:3000/api/tasks/${task._id}`)
    getTasks()
  }

  const changeStatus =async()=>{
    await axios.patch(`http://localhost:3000/api/tasks/${task._id}/status`)
    getTasks()
  }

  return (
    <div className='task-card'>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <span>{task.status ? 'completed' : 'Pending'}</span>
      <div className='btns'>
        <button className='delete-btn' onClick={deleteTask}>Delete</button>
        <button className='change-btn' onClick={changeStatus}>Change Status</button>
      </div>
    </div>
  )
}

export default Taskcard