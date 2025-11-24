import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <>
        <div className="nav-container">
            <h1>TicketChecker.in</h1>
            <div className="nav-items">
                <a href="#">Today Ticket</a>
                <a href="#">Contact US</a>
            </div>
        </div>
    </>
  )
}

export default Navbar