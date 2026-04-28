import React from 'react'

function Heading() {
  return (
    <div className='flex w-full justify-center items-center rounded-[1.75rem] border border-theme-secondary/30 bg-theme-bg/80 px-6 py-8 text-center shadow-[0_15px_50px_rgba(124,58,237,0.18)] glow-pulse float-in'>
      <h1 className='text-left w-full text-white text-5xl font-extrabold'>
        STUDENT<span className='ml-2 text-theme-accent shimmer-text'> SCOREBOARD</span>
      </h1>
    </div>
  )
}

export default Heading;