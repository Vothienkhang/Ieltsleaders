import React from 'react'
import Section from './Section.jsx'
const Card = ({children}) => <div className="card">{children}</div>
export default function About(){
  return (
    <>
      <Section title="About IELTS Leader">
        <Card>
          <p className="muted">We are an education team dedicated to adult learners. Our approach: scaffolded learning, clear rubrics, and continuous feedback loops. We blend classroom practice with real exam simulations and data‑driven progress tracking.</p>
        </Card>
      </Section>
      <Section title="Our Teaching Values">
        <div className="cards">
          <Card><h3>Scaffolding</h3><p className="muted">From guided to independent performance.</p></Card>
          <Card><h3>Feedback</h3><p className="muted">Precise, timely, actionable comments.</p></Card>
          <Card><h3>Community</h3><p className="muted">Cohort accountability and support.</p></Card>
        </div>
      </Section>
    </>
  )
}
