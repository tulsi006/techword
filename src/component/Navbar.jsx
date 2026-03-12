import React from 'react';
import MagneticButton from './MagneticButton';


const Navbar = () => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Services', href: '#services' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-logo">
        <a href="/">NexTech</a>
      </div>

        <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/projects">Projects</Link></li>
        </ul>


      <div className="nav-cta">
        {/* Wrapping the button in your Magnetic component */}
        <Magneticbutton className="contact-btn">
          Let's Talk
        </Magneticbutton>
      </div>
    </nav>
  );
};

export default Navbar;