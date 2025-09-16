import React, { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Register from './components/Register.jsx'
import Footer from './components/Footer.jsx'

const routes = { home: Home, about: About, contact: Contact, register: Register }

export default function App(){
  const [hash, setHash] = useState(() => (location.hash || '#home').slice(1))

  useEffect(() => {
    const onHash = () => setHash((location.hash || '#home').slice(1))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const Page = routes[hash] || Home

  return (
    <div className="app">
      <header className="brand-gradient">
        <div className="container">
          <Nav active={hash} />
          <Hero />
        </div>
      </header>
      <main className="container">
        <Page />
      </main>
      <Footer />
    </div>
  )
}
