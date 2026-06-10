import React from 'react'
import Taskcard from './Taskcard'

const Tasklist = ({tasks, getTasks}) => {
  return (
    <div className='task-section'>
      <h2>ALL TASK</h2>
      {tasks.map((task)=>(
        <Taskcard key={task._id} task={task} getTasks={getTasks}/>
      ))}
    </div>
  )
}

export default Tasklist