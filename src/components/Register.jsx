import React, { useState } from 'react'
import Section from './Section.jsx'

export default function Register(){
  const [form, setForm] = useState({ name:'', email:'', phone:'', course:'' })
  const [status, setStatus] = useState(null)

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setStatus('Submitting...')
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Submission failed')
      setStatus('✅ Submitted. We will contact you within 24h.')
      setForm({ name:'', email:'', phone:'', course:'' })
    } catch (err) {
      setStatus('❌ ' + err.message)
    }
  }

  return (
    <Section title="Registration">
      <form onSubmit={submit} className="grid-2" >
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input id="name" className="input" name="name" value={form.name}
                 onChange={onChange} required placeholder="Your name" />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" className="input" type="email" name="email"
                 value={form.email} onChange={onChange} required placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" className="input" name="phone" value={form.phone}
                 onChange={onChange} required placeholder="098xxxxxxx" />
        </div>
        <div className="field">
          <label htmlFor="course">Course</label>
          <select id="course" className="input" name="course"
                  value={form.course} onChange={onChange} required>
            <option value="" disabled>Select a course</option>
            <option value="foundation">IELTS Foundation 5.0-6.0</option>
            <option value="intensive">IELTS Intensive 6.5+</option>
            <option value="writing">Writing Masterclass</option>
          </select>
        </div>
        <div style={{ gridColumn:'1 / -1', display:'flex', gap:'.75rem', alignItems:'center' }}>
          <button className="btn btn-accent" type="submit">Submit Registration</button>
          {status && <span className="muted">{status}</span>}
        </div>
      </form>
    </Section>
  )
}
