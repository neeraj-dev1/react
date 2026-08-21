import React from 'react'
import Section1 from './components/section1/section1.jsx'
import Section2 from './components/section2/section2.jsx'

const App = () => {
  const users=[
    {
      img: 'https://images.unsplash.com/photo-1565383690591-1ee1b6582cef?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam ullam architecto temporibus impedit. Reiciendis, ratione.',
      tag: 'Satisfied',
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1678453147461-0e53fe848df6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam ullam architecto temporibus impedit. Reiciendis, ratione.',
      tag: 'Underserved',
    },
    {
      img: 'https://images.unsplash.com/photo-1545184180-25d471fe75eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTQ3fHx3b3JraW5nfGVufDB8fDB8fHww',
      intro: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam ullam architecto temporibus impedit. Reiciendis, ratione.',
      tag: 'Underbanked',
    },
  ]


  return (
    <div>

      <Section1 users={users} />
      <Section2 />

    </div>
  )
}

export default App
