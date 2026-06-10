import React, { useEffect, useState } from 'react'
import Taskform from './components/Taskform'
import Tasklist from './components/Tasklist'
import axios from 'axios'

const App = () => {
  const [tasks, setTasks] = useState([])

  const getTasks = async()=>{
    const res = await axios.get('http://localhost:3000/api/tasks/get')
    setTasks(res.data.tasks)
  }

  useEffect(()=>{
    getTasks()
  },[])

  return (
    <div className='container'>
      <h1 className='heading'> TASK - MANAGER </h1>
      <Taskform getTasks={getTasks}/>
      <Tasklist getTasks={getTasks} tasks={tasks}/>
    </div>
  )
}

export default App