

function StudentsSummary() {
  return (
    <div className="w-200 flex items-center justify-between border border-sky-900">
        <div className="flex flex-col border border-r-sky-900 flex-1 p-2 relative inline-block group cursor-pointer hover:bg-sky-400/10">
            <div className="flex flex-col">
            <span className="text-sky-900">TOTAL</span>
            <span className="text-sky-400 text-5xl font-bold">4</span>
            </div>
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-sky-400 transition-all duration-300 group-hover:w-full"></span>
        </div>
        <div className="flex flex-col border border-r-sky-900 flex-1 p-2 relative inline-block group cursor-pointer hover:bg-sky-400/10">
            <div className="flex flex-col">
                 <span className="text-sky-900">PASSED</span>
            <span className="text-sky-400 text-5xl font-bold">4</span>
            </div>
            <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-sky-400 transition-all duration-300 group-hover:w-full"></span>
        </div>
        <div className="flex flex-col  flex-1 p-2 relative inline-block group cursor-pointer hover:bg-sky-400/10">
            <div className="flex flex-col">
                 <span className="text-sky-900">AVG SCORE</span>
            <span className="text-sky-400 text-5xl font-bold">4</span>
            </div>
              <span className="absolute left-0 bottom-0 h-[2px] w-0 bg-sky-400 transition-all duration-300 group-hover:w-full"></span>

        </div>
    </div>
  )
}

export default StudentsSummary;