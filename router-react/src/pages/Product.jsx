import React from 'react'
import { Link } from 'react-router-dom'

const Product = () => {
  return (
    <div>
      <h1>Product page</h1>
      <Link to='/product/men'>Men</Link>
    </div>
  )
}

export default Product
