import React, { useState } from 'react'
import Heading from './components/Heading'
import AddStudent from './components/AddStudent'
import StudentsSummary from './components/StudentsSummary'
import AllDetails from './components/AllDetails'

function App() {

  const initialStudents = [
    {id:1,name:"Aman",score:78},
    {id:2,name:"Alex",score:58},
    {id:3,name:"Joy",score:39}
  ]

  const [students,setStudents] = useState(initialStudents)

  const updateScore = (index,newScore)=>{
    const updated = students.map(s=>s.id === index+1 ? {...s,score:Number(newScore)}:s)

    setStudents(updated)
  }


 


  return (
    <div className='w-full min-h-screen flex flex-col items-center gap-10 p-10 page-bg text-theme-muted'>
      <div className='w-full max-w-6xl rounded-[2rem] border border-theme-secondary/20 bg-theme-surface/90 p-8 shadow-[0_30px_80px_rgba(14,165,233,0.12)] backdrop-blur-xl'>
        <Heading/>
        <div className='space-y-10'>
          <AddStudent students={students} setStudents={setStudents}/>
          <StudentsSummary/>
          <AllDetails students={students} updateScore={updateScore}/>
        </div>
      </div>
    </div>
  )
}

export default App;