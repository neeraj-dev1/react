import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')

  const [task, setTask] = useState([])

  const submitHandler= (e)=>{
    e.preventDefault()

    const copyTask= [...task];

    copyTask.push({title, detail})
    setTask(copyTask)

    setTitle('')
    setDetail('')
  }

  const deleteNote= (idx)=>{
    const copyTask= [...task];
    copyTask.splice(idx,1)

    setTask(copyTask)
  }
  
  return (
    <div className='bg-black h-screen text-white lg:flex'>

      <form 
      onSubmit={(e)=> {
        submitHandler(e)
      }}
      className='flex items-start gap-4 flex-col p-10 lg:w-1/2'>
        <h1 className='text-3xl font-bold'>Add Notes</h1>
        
          <input 
          value={title}
          onChange= {(e)=>{
            setTitle(e.target.value)
          }
        }
            type='text' 
            placeholder='Enter notes here' 
            className='border-2 w-full font-medium px-5 py-2 rounded outline-none'>
          </input>

          <textarea 
          value={detail}
          onChange= {(e)=>{
            setDetail(e.target.value)
          }}
          type='text' 
          placeholder='Write details' 
          className='border-2 w-full font-medium px-5 py-2 rounded outline-none h-35'>
          </textarea>
          <button className='active:scale-95 border-2 w-full bg-white text-black font-medium px-5 py-2 rounded outline-none'>Add note</button>
        
        
      </form>

      <div className=' p-10 lg:w-1/2 lg:border-l-2'>
      <h1 className='text-3xl font-bold'>Recent Notes</h1>

        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-full overflow-auto '>
          {task.map(function(elem, idx){
            return <div key={idx} className='h-52 w-40 rounded-2xl bg-white p-4 flex justify-between items-start flex-col'>
              <div>
                <h3 className='text-black font-bold leading-tight text-xl'>{elem.title}</h3>
              <p className='leading-tight font-medium text-gray-500 mt-2 '>{elem.detail}</p>
              </div>
              <button 
              onClick= {()=>{
                deleteNote(idx)
              }}
              className='bg-red-400 w-full rounded-2xl cursor-pointer active:scale-95 font-bold text-xs py-1 text-white'>Delete</button>
            </div>
          })}
         
        </div>
      
      </div>
      
    </div>
  )
}

export default App
