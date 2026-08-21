import React from 'react'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div className='h-full w-2/3   flex flex-nowwrap overflow-x-auto gap-10'>
      {props.users.map(function(elem, idx){

        return <RightCard key={idx} id={idx} img={elem.img} intro={elem.intro} tag={elem.tag} />
      })}
    
    </div>
  )
}

export default RightContent
