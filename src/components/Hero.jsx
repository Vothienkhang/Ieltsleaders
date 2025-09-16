import React from 'react'
export default function Hero(){
  return (
    <div className="hero">
      <h1>IELTS LEADER</h1>
      <p>Professional IELTS preparation with modern teaching. Orange energy, black confidence.</p>
      <div style={{display:'inline-flex', gap:'.75rem'}}>
        <a href="#register" className="btn btn-accent">Start Registration</a>
        <a href="#about" className="btn btn-primary">Learn More</a>
      </div>
    </div>
  )
}
