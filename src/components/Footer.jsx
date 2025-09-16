import React from 'react'
export default function Footer(){
  return (
    <footer>
      <div className="container row">
        <small className="muted">© {new Date().getFullYear()} IELTS Leader. All rights reserved.</small>
        <small className="muted">Vanilla React + Express API</small>
      </div>
    </footer>
  )
}
