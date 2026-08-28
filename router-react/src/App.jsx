import React from 'react'
import Navbar from './components/navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './pages/Contact'
import Error from './pages/Error'
import Men from './pages/Men'
import Women from './pages/Women'
import Course from './pages/Course'
import CourseDetails from './pages/CourseDetails'
import Nav2 from './pages/Nav2'


const App = () => {
  return (
    <div className='h-screen w-screen bg-black text-white'>
      <Navbar />
      <Nav2 />
      <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/about' element={<About />}></Route>
      <Route path='/product' element={<Product />}>
      <Route path='men' element={<Men />}></Route>
      <Route path='women' element={<Women />}></Route></Route>
      <Route path='/contact' element={<Contact />}></Route>
      <Route path='*' element={<Error />}></Route>
      <Route path='/course' element={<Course />} />
      <Route path='/course/:courseId' element={<CourseDetails />} />
      
      </Routes>
      <Footer />
    </div>
  )
}

export default App
