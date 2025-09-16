import React from 'react'
import Section from './Section.jsx'

const Card = ({title, text}) => (
  <article className="card"><h3>{title}</h3><p className="muted">{text}</p></article>
)

export default function Home(){
  return (
    <>
      <Section title="Why IELTS Leader?">
        <div className="cards">
          <Card title="Expert Tutors" text="Band‑focused strategies and feedback you can act on." />
          <Card title="Smart Curriculum" text="Modular lessons for Listening, Reading, Writing, Speaking." />
          <Card title="Flexible Schedules" text="Evening & weekend cohorts, online or in‑person." />
        </div>
      </Section>
      <Section title="Popular Courses">
        <div className="cards">
          <Card title="IELTS Foundation 5.0‑6.0" text="8 weeks · 2 sessions/week" />
          <Card title="IELTS Intensive 6.5+" text="6 weeks · 3 sessions/week" />
          <Card title="Writing Masterclass" text="Task 1 + Task 2 · Weekly clinics" />
        </div>
      </Section>
    </>
  )
}
