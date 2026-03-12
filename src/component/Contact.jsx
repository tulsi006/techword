import React from 'react';
import { FaYenSign } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="py-20 bg-black text-center">
      <h2 className="text-4xl text-white font-bold mb-8">Get In Touch</h2>
      <form className="max-w-lg mx-auto flex flex-col gap-4">
        <input type="text" placeholder="Name" className="p-4 bg-zinc-900 border border-zinc-800 text-white rounded-lg" />
        <input type="email" placeholder="Email" className="p-4 bg-zinc-900 border border-zinc-800 text-white rounded-lg" />
        <textarea placeholder="Message" rows="5" className="p-4 bg-zinc-900 border border-zinc-800 text-white rounded-lg" />
        <button className="bg-indigo-600 text-white py-4 rounded-lg font-bold hover:bg-indigo-500 transition">Send Message</button>
      </form>
    </section>
  );
};