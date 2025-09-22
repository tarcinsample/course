import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'Features', href: '/features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Demo', href: '/demo' },
];

export default function Header({ openModal }) {
  return (
    <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
    >
      <nav className="max-w-7xl mx-auto my-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 bg-glass-dark backdrop-blur-lg rounded-xl border border-white/10 shadow-lg px-6">
          <NavLink to="/" className="flex-shrink-0 font-display text-2xl font-bold text-primary tracking-wider">
            CA
          </NavLink>
          <div className="hidden md:flex items-baseline space-x-6">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className="font-display text-sm font-bold uppercase tracking-widest text-dark-text hover:text-primary transition-colors"
              >
                {item.name}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center">
            <button
              onClick={openModal}
              className="font-display bg-primary text-dark-bg px-5 py-2 rounded-md text-sm font-bold uppercase tracking-widest hover:bg-primary-hover transition-all duration-300 hover:shadow-glow-primary"
            >
              Sign Up
            </button>
          </div>
        </div>
      </nav>
    </motion.header>
  );
}
