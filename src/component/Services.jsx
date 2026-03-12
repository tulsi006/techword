import React from 'react';
import SpotlightCard from './SpotlightCard';

const Services = () => {
  const services = ["UI/UX Design", "Web Development", "Optic Solutions", "AI Integration"];

  return (
    <section className="py-20 bg-zinc-950 grid grid-cols-1 md:grid-cols-2 gap-6 px-10">
      {services.map((service, i) => (
        <SpotlightCard key={i}>
          <h3 className="text-2xl text-white font-semibold">{service}</h3>
          <p className="text-gray-400 mt-2">Custom solutions tailored for modern tech stacks.</p>
        </SpotlightCard>
      ))}
    </section>
  );
};