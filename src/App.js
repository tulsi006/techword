import React, { useState } from 'react';
import './App.css'; 

// MODULAR COMPONENT IMPORTS
import CustomCursor from './component/CustomCursor.jsx';
import TechMarquee from './component/TechMarquee.jsx';
import Timeline from './component/Timeline.jsx';
import SpotlightCard from './component/SpotlightCard.jsx';
import MagneticButton from './component/MagneticButton.jsx';
import GithubStats from './component/githubStats.jsx';



// 1. INTERNAL COMPONENT (Header Layout)
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={isMenuOpen ? "nav-open" : ""}>
      <div className="container header-container">
        <a href="#home" className="logo">Nex<span>Tech</span></a>
        
        <nav>
          <ul className="nav-links">
            <li><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
            <li><a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a></li>
            <li><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>

        <div 
          className="menu-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          {isMenuOpen ? (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </div>
      </div>
    </header>
  );
};

// 2. MAIN APP ASSEMBLY
const App = () => {
  return (
    <div className="app-container min-h-screen bg-gray-900 text-white">
      {/* Visual Enhancements */}
      <CustomCursor />
      
      <Header />
      
      <main>
        {/* HERO SECTION */}
        <section id="home" className="hero flex flex-col justify-center items-center text-center py-20">
          <div className="container hero-content">
            <h1 className="text-5xl font-bold mb-4">Innovating the Future of <span className="text-blue-500">Technology</span></h1>
            <p className="text-xl text-gray-400 mb-8">We build cutting-edge software solutions, cloud infrastructure, and AI tools.</p>
            <a href="#services" className="btn bg-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition">Explore Our Services</a>
          </div>
        </section>

        {/* INFINITE TECH LOOP */}
        <TechMarquee />

        {/* ABOUT SECTION */}
        <section id="about" className="section py-20">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-3xl font-bold mb-10 border-b-2 border-blue-500 inline-block">About Us</h2>
            <div className="about-content grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="about-text">
                <h3 className="text-2xl font-semibold mb-4">Who We Are</h3>
                <p className="text-gray-300 leading-relaxed">NexTech is a forward-thinking technology agency specializing in digital transformation.</p>
                
                {/* Dynamic GitHub Stats - FIXED ERROR HERE */}
                <div style={{ marginTop: '30px' }}>
                  <GithubStats username="YOUR_ACTUAL_GITHUB_USERNAME" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Animated Journey Timeline */}
          <Timeline />
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="section bg-black/30 py-20">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-3xl font-bold mb-10 text-center">Our Services</h2>
            <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
              
              <SpotlightCard>
                <div className="service-icon" style={{ fontSize: '3rem' }}>💻</div>
                <h3 className="text-xl font-bold mt-4">Custom Software</h3>
                <p className="text-gray-400">Tailor-made web and mobile applications designed to meet requirements.</p>
              </SpotlightCard>

              <SpotlightCard>
                <div className="service-icon" style={{ fontSize: '3rem' }}>☁️</div>
                <h3 className="text-xl font-bold mt-4">Cloud Architecture</h3>
                <p className="text-gray-400">Scalable, secure, and highly available cloud infrastructure deployment.</p>
              </SpotlightCard>

              <SpotlightCard>
                <div className="service-icon" style={{ fontSize: '3rem' }}>🛡️</div>
                <h3 className="text-xl font-bold mt-4">Cybersecurity</h3>
                <p className="text-gray-400">Comprehensive security audits and data protection strategies.</p>
              </SpotlightCard>

            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section py-20">
          <div className="container mx-auto px-4">
            <h2 className="section-title text-3xl font-bold mb-10">Get In Touch</h2>
            <div className="contact-container grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="contact-info">
                <h3 className="text-2xl font-semibold mb-4">Let's build something great.</h3>
                <p className="mb-2">📧 hello@nextech.com</p>
                <p>📍 Silicon Valley, CA</p>
              </div>
              
              <form className="contact-form space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Your Name" className="w-full p-3 bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" required />
                <input type="email" placeholder="Your Email" className="w-full p-3 bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" required />
                <textarea rows="5" placeholder="Your Message" className="w-full p-3 bg-gray-800 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
                
                <MagneticButton className="btn w-full py-3 bg-blue-600 rounded-lg font-bold">
                  Send Message
                </MagneticButton>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="py-10 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center">
          <div className="footer-brand mb-4">
            <h2 className="text-2xl font-bold">Nex<span className="text-blue-500">Tech</span></h2>
            <p className="text-gray-500">Empowering businesses through code.</p>
          </div>
          <div className="footer-bottom border-t border-gray-800 pt-6">
            <p className="text-gray-600">&copy; {new Date().getFullYear()} NexTech Solutions. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;