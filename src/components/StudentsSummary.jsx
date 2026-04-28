

function StudentsSummary() {
  return (
    <div className='grid w-full gap-4 md:grid-cols-3'>
      {[
        { label: 'TOTAL', value: 4 },
        { label: 'PASSED', value: 4 },
        { label: 'AVG SCORE', value: 4 },
      ].map((stat) => (
        <div key={stat.label} className='group rounded-[1.5rem] border border-theme-secondary/20 bg-theme-surface/80 p-6 text-white shadow-[0_15px_40px_rgba(34,211,238,0.08)] transition hover:-translate-y-1 hover:border-theme-accent/40 hover:bg-theme-surface/95'>
          <span className='block text-sm uppercase tracking-[0.25em] text-theme-muted'>{stat.label}</span>
          <span className='mt-4 block text-5xl font-extrabold text-theme-primary'>{stat.value}</span>
          <span className='absolute left-0 bottom-0 h-1 w-0 bg-gradient-to-r from-theme-primary to-theme-accent transition-all duration-300 group-hover:w-full'></span>
        </div>
      ))}
    </div>
  )
}

export default StudentsSummary;