import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header>
      <h1>🌞 Solar System Learning Portal</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/planets">Planets</Link>
        <Link to="/eclipse">Eclipse</Link>
        <a href="/register.html">Register</a>
        <a href="/sun.html">Sun</a>
        <a href="/feedback.html">Feedback</a>
      </nav>
    </header>
  );
}

export default Navbar;