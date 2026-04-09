import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="global-header">
      <h1>Student Registration</h1>
      <nav className="global-nav">
        <Link to="/">Home</Link>
        <Link to="/register">Register</Link>
        <Link to="/sun">Sun</Link>
        <Link to="/planets">Planets</Link>
        <Link to="/eclipse">Eclipse</Link>
        <Link to="/learning">Learning</Link>
        <Link to="/assessment">Assessment</Link>
        <a href="/feedback_contact.html">Feedback/Contact</a>
      </nav>
    </header>
  );
}

export default Navbar;