import React, { useState } from 'react'

const Counter = () => {

    const [Num, setNum] = useState(0)
    
    function increaseNum() {
        setNum(Num+1)
    }

    function decreaseNum() {
        setNum(Num-1)
    }

    function jumpNum() {
        setNum(Num+5)
    }

  return (
    <div className='main'>
      <div>
        <h1>{Num}</h1>
        <button onClick={increaseNum}>Increase</button>
        <button onClick={decreaseNum}>Decrease</button>
        <button onClick={jumpNum}>Increase by 5</button>
      </div>
    </div>
  )
}

export default Counter
