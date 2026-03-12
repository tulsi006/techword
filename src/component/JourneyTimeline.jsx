import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const journeyData = [
  {
    year: "2026",
    title: "Lead Developer at NexTech",
    desc: "Spearheaded the development of a high-performance React portfolio with advanced motion effects.",
    tech: ["React", "Framer Motion", "Tailwind"]
  },
  {
    year: "2025",
    title: "Full Stack Project: TP Optics",
    desc: "Built a specialized business platform focusing on optics technology and UI/UX design.",
    tech: ["Next.js", "Node.js", "PostgreSQL"]
  },
  {
    year: "2024",
    title: "CS Fundamentals & UML",
    desc: "Mastered system design principles, including Sequence and Activity diagrams for complex systems.",
    tech: ["System Design", "UML", "Algorithms"]
  }
];

const TimelineItem = ({ item, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: index * 0.2 }}
      className={`relative flex flex-col md:flex-row items-center justify-between w-full mb-16 ${
        index % 2 === 0 ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Spacer for Desktop */}
      <div className="hidden md:block w-5/12" />

      {/* Center Icon/Node */}
      <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center">
        <div className="h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)] z-10" />
      </div>

      {/* Content Card */}
      <div className="w-full md:w-5/12 ml-8 md:ml-0 bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:border-cyan-400/50 transition-colors group">
        <span className="font-mono text-cyan-400 text-sm font-bold tracking-widest">{item.year}</span>
        <h3 className="text-xl font-bold text-white mt-1 group-hover:text-cyan-400 transition-colors">
          {item.title}
        </h3>
        <p className="text-gray-400 mt-3 leading-relaxed text-sm">
          {item.desc}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {item.tech.map((t) => (
            <span key={t} className="text-[10px] px-2 py-1 bg-cyan-400/10 text-cyan-300 rounded uppercase tracking-wider font-semibold">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default function JourneyTimeline() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="py-20 bg-[#020617] text-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-20 tracking-tighter">
          My <span className="text-cyan-400 underline underline-offset-8 decoration-2">Journey</span>
        </h2>

        <div className="relative">
          {/* Animated Vertical Line */}
          <motion.div 
            style={{ scaleY, originY: 0 }}
            className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyan-400 to-blue-600 hidden md:block"
          />
          
          {/* Static Background Line for Mobile/Base */}
          <div className="absolute left-2 md:left-1/2 md:-translate-x-1/2 w-0.5 h-full bg-white/10" />

          {journeyData.map((item, index) => (
            <TimelineItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}