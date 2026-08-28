import React from 'react'
import { useNavigate } from 'react-router-dom'

const Nav2 = () => {

    let navigate = useNavigate()

  return (
    <div className='p-4 gap-4 flex'>
      <button 
      onClick ={()=>{
        navigate('/')
      }}
      className='px-3 py-2 bg-amber-400 rounded active:scale-95'>
        Return to Home
        </button>

         <button 
      onClick ={()=>{
        navigate(-1)
      }}
      className='px-3 py-2 bg-amber-400 rounded active:scale-95'>
        Prev
        </button>

         <button 
      onClick ={()=>{
        navigate(+1)
      }}
      className='px-3 py-2 bg-amber-400 rounded active:scale-95'>
        Next
        </button>
    </div>
  )
}

export default Nav2
