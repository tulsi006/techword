import React from 'react';
import { motion } from 'framer-motion';

const techStack = ["React", "Next.js", "Tailwind CSS", "Node.js", "MongoDB", "TypeScript", "Framer Motion"];

const TechMarquee = () => {
  return (
    <div className="relative flex w-full overflow-hidden bg-transparent py-10">
      {/* Optional: Side gradients for a "fade out" effect */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-gray-900 to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-gray-900 to-transparent z-10" />

      <motion.div 
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }} 
        transition={{ ease: "linear", duration: 15, repeat: Infinity }}
      >
        {/* Render twice for seamless looping */}
        {[...techStack, ...techStack].map((tech, index) => (
          <div key={index} className="flex items-center px-10 text-3xl font-black text-white/50 hover:text-white transition-colors cursor-default">
            {tech}
            <span className="ml-10 text-blue-500">•</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TechMarquee;