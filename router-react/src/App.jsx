import React from 'react'
import Navbar from './components/navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import { Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './pages/Contact'
import Error from './pages/Error'


const App = () => {
  return (
    <div className='h-screen w-screen bg-black text-white'>
      <Navbar />
      <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/about' element={<About />}></Route>
      <Route path='/product' element={<Product />}></Route>
      <Route path='/contact' element={<Contact />}></Route>
      <Route path='*' element={<Error />}></Route>
      </Routes>
      <Footer />
    </div>
  )
}

export default App
