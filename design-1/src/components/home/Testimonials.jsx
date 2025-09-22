import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const testimonials = [
  {
    quote: "Code Asthram has transformed my classroom. My students are more engaged than ever, and they're learning real-world skills without even realizing it. The teacher dashboard is a lifesaver!",
    author: 'Sarah Johnson',
    title: '4th Grade Teacher, Northwood Elementary',
    image: 'https://i.pravatar.cc/150?img=1',
  },
  {
    quote: "As a district administrator, I'm always looking for tools that are both effective and scalable. Code Asthram's platform is incredibly robust, secure, and the support has been top-notch.",
    author: 'Michael Chen',
    title: 'Director of Technology, Oak Valley School District',
    image: 'https://i.pravatar.cc/150?img=2',
  },
  {
    quote: "I used to think coding was boring, but the block puzzles are so much fun! I built my first game last week and showed it to all my friends.",
    author: 'Emily Rodriguez',
    title: 'Student, Age 11',
    image: 'https://i.pravatar.cc/150?img=3',
  },
];

const variants = {
  enter: (direction) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    zIndex: 0,
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
  }),
};

export default function Testimonials() {
  const [[page, direction], setPage] = useState([0, 0]);
  const i = page % testimonials.length;

  const paginate = (newDirection) => {
    setPage([page + newDirection, newDirection]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      paginate(1);
    }, 5000); // Autoplay every 5 seconds
    return () => clearInterval(interval);
  }, [page]);

  return (
    <section className="py-24 sm:py-32 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Testimonials</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-light-text dark:text-dark-text sm:text-4xl">
            Trusted by Educators and Students
          </p>
        </div>
        <div className="mt-20 relative h-80">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: 'spring', stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 },
              }}
              className="absolute w-full h-full flex flex-col items-center justify-center"
            >
              <div className="max-w-3xl mx-auto text-center">
                <p className="text-xl italic text-gray-900 dark:text-gray-100 md:text-2xl">
                  "{testimonials[i].quote}"
                </p>
                <div className="mt-8 flex items-center justify-center">
                  <img className="h-12 w-12 rounded-full" src={testimonials[i].image} alt={testimonials[i].author} />
                  <div className="ml-4 text-left">
                    <div className="text-base font-medium text-light-text dark:text-dark-text">{testimonials[i].author}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{testimonials[i].title}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 flex items-center justify-between">
            <button
              onClick={() => paginate(-1)}
              className="p-2 rounded-full bg-white/50 hover:bg-white dark:bg-dark-card/50 dark:hover:bg-dark-card text-gray-600 dark:text-gray-300"
            >
              <FaChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={() => paginate(1)}
              className="p-2 rounded-full bg-white/50 hover:bg-white dark:bg-dark-card/50 dark:hover:bg-dark-card text-gray-600 dark:text-gray-300"
            >
              <FaChevronRight className="h-6 w-6" />
            </button>
          </div>
          <div className="absolute bottom-0 w-full flex justify-center space-x-2">
            {testimonials.map((_, index) => (
                <button
                    key={index}
                    onClick={() => setPage([index, index > i ? 1 : -1])}
                    className={`h-2 w-2 rounded-full ${i === index ? 'bg-primary' : 'bg-gray-400'}`}
                />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
