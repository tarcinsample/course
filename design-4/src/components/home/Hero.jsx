import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

export default function Hero() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 text-dark-text overflow-hidden">
      {/* Left Pane (Content) */}
      <motion.div
        className="flex flex-col justify-center items-center lg:items-start text-center lg:text-left p-8 sm:p-16"
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black uppercase tracking-tighter">
          <span className="block">Shape the</span>
          <span className="block text-primary">Future</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-gray-300">
          An immersive platform where creativity and code collide. Build, learn, and showcase your digital masterpieces.
        </p>
        <motion.div
          className="mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Link
            to="/demo"
            className="inline-flex items-center gap-3 rounded-md bg-primary px-8 py-4 text-lg font-bold text-dark-bg shadow-lg shadow-glow-primary transition-all duration-300 hover:bg-primary-hover hover:shadow-none"
          >
            Enter the Playground
            <FaArrowRight />
          </Link>
        </motion.div>
      </motion.div>

      {/* Right Pane (Visual) */}
      <motion.div
        className="relative hidden lg:block"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/shared/assets/screenshot-1.png)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-dark-bg via-transparent to-dark-bg opacity-80" />
        <motion.div
            className="absolute inset-0 bg-gradient-to-r from-accent to-primary animate-gradient-pan"
            style={{backgroundSize: '400% 400%'}}
            initial={{opacity: 0}}
            animate={{opacity: 0.3}}
            transition={{duration: 2, delay: 0.5}}
        />
      </motion.div>
    </div>
  );
}
