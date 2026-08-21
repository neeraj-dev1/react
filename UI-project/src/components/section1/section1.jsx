import React from 'react'
import Navbar from'./navbar.jsx'
import Page1content from './Page1content.jsx'

const section1 = (props) => {
  return (
    <div className="">
    <Navbar />
    <Page1content users={props.users} />
    </div>
  )
}

export default section1
