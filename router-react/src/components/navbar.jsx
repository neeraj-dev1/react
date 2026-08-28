import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between py-4 px-8 bg-blue-500'>
      <h2 className='text-2xl font-bold'>Neeraj</h2>
      <div className='flex gap-10'>
        <Link className='text-xl font-bold' to='/'>Home</Link>
        <Link className='text-xl font-bold' to='/about'>About</Link>
        <Link className='text-xl font-bold' to='course'>Course</Link>
        <Link className='text-xl font-bold' to='/product'>Product</Link>
        <Link className='text-xl font-bold' to='/contact'>Contact</Link>
        
        
      </div>
    </div>
  )
}

export default Navbar
