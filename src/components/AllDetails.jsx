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
    <div className="w-200">
        <div className="flex border border-sky-900 p-2 justify-between items-center">
          <span className="text-sky-900 text-xs">STUDENT RECORDS</span>
          <span className="text-sky-900 text-xs">4 Enteries</span>
        </div>
      <table className="w-full border border-sky-900 border-collapse">
  <thead>
    <tr className="text-sky-900">
      <th className="text-left p-3 border-b border-sky-900">Name</th>
      <th className="text-left p-3 border-b border-sky-900">Score</th>
      <th className="text-left p-3 border-b border-sky-900">Status</th>
      <th className="text-left p-3 border-b border-sky-900">Update</th>
    </tr>
  </thead>

  <tbody>
  
   {students.map((item,index)=>{


    return (
        <tr className="text-sky-900">
      <td className="p-3">{item.name}</td>
      <td className="p-3">{item.score}</td>

      <td className="p-3 ">

         {item.score>=40 ? <div className="flex items-center gap-1 w-20 p-1 px-2 text-sm text-sky-600 border border-sky-500">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
          <span>Pass</span>
        </div> :  <div className="flex items-center gap-1 w-20 p-1 px-2 text-sm text-red-600 border border-red-500">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
          <span>Fail</span>
          </div>


         }

      
       
        
      </td>

      <td className="p-3 flex gap-3 items-center">
        <input
          type="text"
          value={inputs[index]}
          onChange={(e)=>handleChange(index,e.target.value)}
          className="w-12 p-1 px-2 outline-none border border-sky-200 text-sky-900 focus:outline-2 focus:outline-white"
        />
        <button className="border border-sky-900 px-3 py-1 cursor-pointer hover:bg-sky-200 hover:text-sky-400" onClick={(e)=>updateScore(index,inputs[index])}>
          Save
        </button>
      </td>
    </tr>
    )
   })

   }
  </tbody>
</table>
    </div>
  )
}

export default AllDetails;