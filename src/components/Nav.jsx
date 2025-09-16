import React from 'react'
export default function Nav({active}){
  return (
    <nav className="nav" aria-label="Main Navigation">
      <div className="logo" aria-label="IELTS Leader logo"><span>IL</span></div>
      <div style={{display:'flex',gap:'.25rem',alignItems:'center'}}>
        <a href="#home" className={active==='home'?'active':''}>Home</a>
        <a href="#about" className={active==='about'?'active':''}>About</a>
        <a href="#contact" className={active==='contact'?'active':''}>Contact</a>
        <a href="#register" className="btn btn-primary">Register</a>
      </div>
    </nav>
  )
}
