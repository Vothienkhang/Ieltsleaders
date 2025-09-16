import React from 'react'
import Section from './Section.jsx'
export default function Contact(){
  return (
    <>
      <Section title="Contact">
        <div className="card">
          <p className="muted">Email: hello@ieltsleader.edu · Phone: +84 0900 000 000</p>
          <p className="muted">Address: 123 Nguyen Van Linh, HCMC · Mon–Sat: 8:00–21:00</p>
        </div>
      </Section>
      <Section title="Find us">
        <div className="card" style={{borderRadius:'1.25rem', overflow:'hidden'}}>
          <div style={{position:'relative', aspectRatio:'16/9'}}>
            <iframe title="Map" src="https://www.openstreetmap.org/export/embed.html?bbox=106.660172%2C10.762622%2C106.700172%2C10.792622&layer=mapnik" style={{border:0, position:'absolute', inset:0, width:'100%', height:'100%'}} loading="lazy"></iframe>
          </div>
        </div>
      </Section>
    </>
  )
}
