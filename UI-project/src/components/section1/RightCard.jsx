import React from 'react'

const RightCard = (props) => {
  return (
    <div className='bg-blue-200 h-full w-100 rounded-4xl overflow-hidden relative flex-nowrap shrink-0'>
        <img className='h-full w-full object-cover ' src={props.img} alt='right card'></img>
      <div className='absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between
      '>
        <h1 className='text-black text-3xl font-bold bg-white h-12 w-12 rounded-full flex items-center justify-center'>{props.id+1}</h1>
        
        <div>
            <p className='text-white text-xl mb-10 font-bold leading-relaxed'>{props.intro}</p>
            <div className='flex items-center justify-between'>
                <button className='bg-blue-500 px-9 py-3 text-white rounded-full text-lg'>{props.tag}</button>
        <button className='bg-blue-500 px-5 py-3 text-white rounded-full text-lg m-4'>
            <i className="ri-arrow-right-line"></i>
        </button></div>
        </div>
      </div>
    </div>
  )
}

export default RightCard
