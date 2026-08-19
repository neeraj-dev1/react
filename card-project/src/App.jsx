import React from 'react'
import card from './components/card'

const App = () => {
  return (
    <div>
      <div className='parent'>
        {card()}
        {card()}
      </div>
      
      
    </div>
  )
}

export default App
