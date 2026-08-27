import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1);

  const getData= async()=> {
    const response= await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=20`)

    setUserData(response.data)
    
  }

  useEffect(function(){
    getData()
  }, [index])

  let printUserData= <h3 className='text-gray-300 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>loading...</h3>

  if (userData.length > 0){
    printUserData= userData.map(function(elem, idx){

      return <div key={idx}>
        <a href={elem.url} target='_blank'>
          <div className='h-52 w-50 overflow-hidden rounded-xl'>
            <img className='h-full w-full object-cover' src={elem.download_url} alt=''></img>
          </div>
          <h2 className='font-bold text-lg'>{elem.author}</h2>
        </a>
      </div>
    })
  }
  return (
    <div className='bg-black h-screen text-white'>
      <div className='flex flex-wrap gap-4 p-8 h-[82%] '>
          {printUserData}
        </div>  

        <div className='flex justify-center items-center gap-4 p-4'>
          <button 
          onClick= {()=>{
            if (index>1){
              setIndex(index-1)
              setUserData([])
            }
          }}
          className='bg-amber-400 px-6 py-3 font-semibold active:scale-95 rounded '>Prev</button>
          <h4>page {index}</h4>
          <button 
          onClick= {()=>{
            setIndex(index+1)
            setUserData([])
          }}
          className='bg-amber-400 px-6 py-3 font-semibold active:scale-95 rounded'>Next</button>
        </div>
    </div>
         
  )
}

export default App
