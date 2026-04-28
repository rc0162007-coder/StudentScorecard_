import { useState } from "react"

function AddStudent({students,setStudents}) {

    const [newStudent,setNewStudent] = useState({
        id:"",
        name:"",
        score:""
    })


    const handleNameChange = (value,index)=>{
        setNewStudent(s=>({
            ...s,
            id:index+1,
            name:value
        }))
    }

       const handleScoreChange = (value,index)=>{
        setNewStudent(s=>({
            ...s,
            score:value
        }))
    }

    const submitStudent = ()=>{
        setStudents((prev)=>[...prev,newStudent])

        setNewStudent({
        id:"",
        name:"",
        score:""
        })
    }


  return (
    <div className='w-full rounded-[1.75rem] border border-theme-secondary/20 bg-theme-surface/80 shadow-[0_20px_50px_rgba(34,211,238,0.12)]'>
      <div className='flex flex-col gap-4 p-6'>
        <div className='flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-theme-secondary/20 bg-theme-bg/80 px-5 py-4 text-theme-muted'>
          <div className='flex items-center gap-3 text-white'>
            <span className='inline-flex h-3.5 w-3.5 rounded-full bg-theme-primary shadow-[0_0_12px_rgba(124,58,237,0.5)]'></span>
            <h4 className='text-lg font-semibold'>Register Student</h4>
          </div>
          <span className='text-xs uppercase tracking-[0.2em] text-theme-accent'>New Entry</span>
        </div>

        <div className='flex flex-col gap-3 md:flex-row'>
          <input
            type='text'
            placeholder='Student name'
            className='flex-1 rounded-3xl border border-theme-secondary/20 bg-theme-bg/90 px-5 py-4 text-white outline-none transition focus:border-theme-primary focus:ring-2 focus:ring-theme-primary/30'
            value={newStudent.name}
            onChange={(e) => handleNameChange(e.target.value)}
          />
          <input
            type='text'
            placeholder='Score (0-100)'
            className='flex-1 rounded-3xl border border-theme-secondary/20 bg-theme-bg/90 px-5 py-4 text-white outline-none transition focus:border-theme-primary focus:ring-2 focus:ring-theme-primary/30'
            value={newStudent.score}
            onChange={(e) => handleScoreChange(e.target.value)}
          />
          <button
            className='rounded-3xl bg-theme-primary px-7 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-white transition hover:bg-theme-secondary hover:text-theme-bg'
            onClick={submitStudent}
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddStudent;