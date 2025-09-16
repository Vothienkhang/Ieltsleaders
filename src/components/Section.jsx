import React from 'react'
export default function Section({title, children}){
  return (
    <section>
      <h2 className="title" style={{fontSize:'1.75rem', margin:'0 0 1rem'}}>{title}</h2>
      {children}
    </section>
  )
}
