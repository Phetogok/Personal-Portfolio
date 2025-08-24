import React from 'react'
import {Link} from 'react-router-dom'

export default function Navbar() {
  return (
    <header>
      <nav>
        <div className='logo'>Evi.dev</div>

        <ul>
          <li><Link className='link' to="/">Home</Link></li>
          <li><Link className='link' to="/about">About</Link></li>
          <li><Link className='link' to="/projects">Projects</Link></li>
          <li><Link className='link' to="/contact">Contact</Link></li>
        </ul>
      </nav>
  
    </header>
  )
}
