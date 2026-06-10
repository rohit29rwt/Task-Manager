import React, { useState } from 'react'
import axios from 'axios'

const Taskform = ({getTasks}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit=async (e)=> {
    e.preventDefault()

    await axios.post("http://localhost:3000/api/tasks/create",{title, description})

    getTasks()
    setTitle("")
    setDescription("")
  }

  return (
    <div className='form-section'>
      <h2>Add Task</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Task Title" value={title} onChange={(e) =>setTitle(e.target.value)}/>
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)}/>
        <button type="submit"> Add Task </button>
      </form>
    </div>
  )
}

export default Taskform