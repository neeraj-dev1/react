import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
      
      <div className='flex justify-center items-center gap-3 p-5'>
        <Link className='text-3xl font-bold' to='/product/men'>Men</Link>
        <p className='text-3xl'>|</p>
      <Link className='text-3xl font-bold' to='/product/women'>Women</Link>
      </div>
      <Outlet />
    </div>
  )
}

export default Product
