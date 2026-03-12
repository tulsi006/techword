import React from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    year: "2026",
    title: "Lead Developer at NexTech",
    description: "Spearheaded the development of a high-performance React portfolio with advanced motion effects.",
  },
  {
    year: "2025",
    title: "Full Stack Project: TP Optics",
    description: "Built a specialized business platform focusing on optics technology and UI/UX design.",
  },
  {
    year: "2024",
    title: "CS Fundamentals & UML",
    description: "Mastered system design principles, including Sequence and Activity diagrams for complex systems.",
  },
];

const Timeline = () => {
  return (
    <div className="timeline-section">
      <h2 className="timeline-heading">My Journey</h2>
      <div className="timeline-container">
        {/* The vertical center line */}
        <div className="timeline-line"></div>

        {experiences.map((exp, index) => (
          <motion.div 
            key={index}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <span className="timeline-year">{exp.year}</span>
              <h3>{exp.title}</h3>
              <p>{exp.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;