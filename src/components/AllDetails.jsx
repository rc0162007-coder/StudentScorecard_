import { useEffect, useState } from "react";

function AllDetails({students,updateScore}) {

  const [inputs,setInputs] = useState(students.map(s=>s.score))

  const handleChange = (index,value)=>{
  
     const newInputs = [...inputs]
     newInputs[index] = value
     setInputs(newInputs)
  }
  
 useEffect(()=>{
  setInputs(students.map(s=>s.score))
 },[students])



  return (
    <div className='w-full rounded-[1.75rem] border border-theme-secondary/20 bg-theme-surface/80 shadow-[0_20px_60px_rgba(34,211,238,0.12)]'>
      <div className='flex flex-col gap-4 border-b border-theme-secondary/20 bg-theme-bg/80 px-6 py-4 text-theme-muted md:flex-row md:justify-between'>
        <span className='text-sm uppercase tracking-[0.2em] text-white'>Student Records</span>
        <span className='text-sm uppercase tracking-[0.2em] text-theme-accent'>4 Entries</span>
      </div>
      <div className='overflow-x-auto'>
        <table className='w-full border-collapse text-theme-muted'>
          <thead>
            <tr className='text-theme-muted'>
              {['Name', 'Score', 'Status', 'Update'].map((label) => (
                <th key={label} className='text-left p-4 text-xs uppercase tracking-[0.2em] text-theme-accent/80'>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((item, index) => (
              <tr key={item.id} className='border-t border-theme-secondary/10 bg-theme-bg/10'>
                <td className='p-4 text-white'>{item.name}</td>
                <td className='p-4 text-theme-muted'>{item.score}</td>
                <td className='p-4'>
                  {item.score >= 40 ? (
                    <div className='inline-flex items-center gap-2 rounded-full border border-theme-success/30 bg-theme-success/10 px-3 py-2 text-sm text-theme-success'>
                      <span className='h-2.5 w-2.5 rounded-full bg-theme-success'></span>
                      Pass
                    </div>
                  ) : (
                    <div className='inline-flex items-center gap-2 rounded-full border border-theme-danger/30 bg-theme-danger/10 px-3 py-2 text-sm text-theme-danger'>
                      <span className='h-2.5 w-2.5 rounded-full bg-theme-danger'></span>
                      Fail
                    </div>
                  )}
                </td>
                <td className='p-4 flex flex-wrap gap-3'>
                  <input
                    type='text'
                    value={inputs[index]}
                    onChange={(e) => handleChange(index, e.target.value)}
                    className='w-20 rounded-2xl border border-theme-secondary/20 bg-theme-bg/90 px-3 py-2 text-white outline-none transition focus:border-theme-primary focus:ring-2 focus:ring-theme-primary/20'
                  />
                  <button
                    className='rounded-2xl bg-theme-secondary px-4 py-2 text-sm font-semibold text-theme-bg transition hover:bg-theme-primary hover:text-white'
                    onClick={() => updateScore(index, inputs[index])}
                  >
                    Save
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AllDetails;