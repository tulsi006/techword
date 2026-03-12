import React from 'react';
import { motion } from 'framer-motion';

const CaseStudy = ({ title, tech, challenge, solution, image }) => {
  return (
    <div className="bg-zinc-950 text-white min-h-screen pt-24 pb-10 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-6xl font-black mb-4">{title || "Project Name"}</h1>
          <div className="flex gap-3">
            {tech?.map((t) => (
              <span key={t} className="bg-indigo-900/30 text-indigo-400 px-3 py-1 rounded-full text-xs border border-indigo-500/20">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        <img src={image || "/api/placeholder/800/400"} alt={title} className="w-full h-auto rounded-xl border border-zinc-800 mb-12 shadow-2xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-indigo-500 font-bold uppercase tracking-widest text-sm mb-2">The Challenge</h3>
            <p className="text-gray-300 leading-relaxed">{challenge || "Describing the problem you solved..."}</p>
          </div>
          <div>
            <h3 className="text-indigo-500 font-bold uppercase tracking-widest text-sm mb-2">The Solution</h3>
            <p className="text-gray-300 leading-relaxed">{solution || "How you used NexTech principles to solve it..."}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;