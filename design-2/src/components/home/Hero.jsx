import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaRocket } from 'react-icons/fa';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
};

const floatingVariants = (duration, y) => ({
    animate: {
        y: [0, y, 0],
        transition: {
            duration: duration,
            repeat: Infinity,
            ease: 'easeInOut'
        }
    }
});


export default function Hero() {
  return (
    <div className="relative text-center py-24 sm:py-32 lg:py-40 px-4 sm:px-6 lg:px-8 overflow-hidden bg-light-bg dark:bg-dark-bg">
      {/* Background shapes */}
      <motion.div
        className="absolute top-1/4 left-1/12 w-16 h-16 bg-accent rounded-full opacity-50"
        variants={floatingVariants(4, -20)}
        animate="animate"
      />
      <motion.div
        className="absolute top-1/2 right-1/12 w-24 h-24 bg-secondary rounded-4xl opacity-50"
        style={{ rotate: 45 }}
        variants={floatingVariants(6, 30)}
        animate="animate"
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-12 h-12 bg-primary rounded-2xl opacity-50"
        style={{ rotate: -30 }}
        variants={floatingVariants(5, -15)}
        animate="animate"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl font-extrabold tracking-tight text-light-text dark:text-dark-text sm:text-6xl lg:text-7xl"
          style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.1)' }}
        >
          Start Your Coding Adventure!
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-2xl mx-auto text-lg text-gray-700 dark:text-gray-200 sm:text-xl"
        >
          Jump into a world of fun and creativity. Learn to build games, animations, and more with our awesome block-based coding platform.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/pricing"
              className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-bold text-white shadow-lg hover:bg-primary-hover"
            >
              <FaRocket />
              Let's Go!
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/demo"
              className="inline-block rounded-full px-8 py-4 text-lg font-bold leading-7 text-light-text dark:text-dark-text ring-2 ring-inset ring-primary hover:bg-primary/10"
            >
              See the Playground
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
