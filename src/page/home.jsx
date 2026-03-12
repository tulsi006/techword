import React from 'react';
import { motion } from 'framer-motion';

// Component Imports
import Hero from '../components/Hero';
import TechMarquee from '../components/TechMarquee';
import Services from '../components/Services';
import Timeline from '../components/Timeline';
import Contact from '../components/Contact';
import SpotlightCard from '../components/SpotlightCard';

const Home = () => {
  return (
    <motion.main 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="bg-black"
    >
      {/* 1. Hero Section - The Hook */}
      <Hero />

      {/* 2. Brand/Tech Loop - Visual Social Proof */}
      <TechMarquee />

      {/* 3. Services Section - Using Spotlight Cards */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Expertise</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            From optical precision to digital architecture, we build tools for the next generation.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <SpotlightCard>
            <h3 className="text-xl font-bold text-white">Frontend Architecture</h3>
            <p className="text-zinc-400 mt-2">Specializing in React, Framer Motion, and high-performance UIs.</p>
          </SpotlightCard>
          
          <SpotlightCard>
            <h3 className="text-xl font-bold text-white">System Design</h3>
            <p className="text-zinc-400 mt-2">Comprehensive UML modeling and scalable backend structures.</p>
          </SpotlightCard>
          
          <SpotlightCard>
            <h3 className="text-xl font-bold text-white">Digital Optics</h3>
            <p className="text-zinc-400 mt-2">Innovative UI solutions for TP Optics and advanced visual tools.</p>
          </SpotlightCard>
        </div>
      </section>

      {/* 4. Journey Section */}
      <Timeline />

      {/* 5. Contact Section - Final CTA */}
      <Contact />
      
    </motion.main>
  );
};

export default Home;