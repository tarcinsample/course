import { useState } from 'react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1500)),
      {
        loading: 'Transmitting...',
        success: <b>Signal received. We will respond.</b>,
        error: <b>Transmission failed.</b>,
      }
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-24 sm:py-32 px-4">
      <div className="relative w-full max-w-2xl">
        <div className="absolute -inset-2 bg-gradient-to-r from-accent to-primary rounded-lg blur-xl opacity-50 animate-pulse" />
        <div className="relative bg-glass-dark backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-4xl font-black text-center text-dark-text uppercase tracking-widest">
              Make Contact
            </h1>
            <p className="mt-2 text-center text-gray-300">
              Send a signal across the void. We're listening.
            </p>
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="space-y-1">
                <label htmlFor="name" className="font-display text-sm font-bold uppercase tracking-wider text-gray-400">Name</label>
                <input type="text" id="name" className="w-full bg-white/5 border border-white/10 rounded-md py-2 px-4 text-dark-text focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="space-y-1">
                <label htmlFor="email" className="font-display text-sm font-bold uppercase tracking-wider text-gray-400">Email</label>
                <input type="email" id="email" className="w-full bg-white/5 border border-white/10 rounded-md py-2 px-4 text-dark-text focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="space-y-1">
                <label htmlFor="message" className="font-display text-sm font-bold uppercase tracking-wider text-gray-400">Message</label>
                <textarea id="message" rows="4" className="w-full bg-white/5 border border-white/10 rounded-md py-2 px-4 text-dark-text focus:outline-none focus:ring-2 focus:ring-primary"></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="font-display bg-primary text-dark-bg px-8 py-3 rounded-md text-sm font-bold uppercase tracking-widest hover:bg-primary-hover transition-all duration-300 hover:shadow-glow-primary"
                >
                  Transmit
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
