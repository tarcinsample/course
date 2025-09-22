import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function Hero() {
  return (
    <div className="relative text-center py-24 sm:py-32 lg:py-48 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decoration */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-light-bg dark:bg-dark-bg" />
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-primary/10 to-transparent dark:from-primary/20" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto"
      >
        <motion.h1
          variants={itemVariants}
          className="text-4xl font-extrabold tracking-tight text-light-text dark:text-dark-text sm:text-5xl lg:text-6xl"
        >
          A New Era of Interactive Learning
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300 sm:text-xl"
        >
          Code Asthram provides an engaging, block-based coding environment designed to make programming accessible and fun for students of all ages.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="mt-10 flex justify-center gap-4"
        >
          <Link
            to="/pricing"
            className="inline-block rounded-md bg-primary px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Get Started for Free
          </Link>
          <Link
            to="/demo"
            className="inline-block rounded-md px-6 py-3 text-base font-semibold leading-7 text-light-text dark:text-dark-text ring-1 ring-inset ring-gray-300 dark:ring-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            See a Demo
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
