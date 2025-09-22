import { Disclosure } from '@headlessui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: "What's the best age to start?",
    answer: "If you're old enough to play games, you're old enough to make them! We recommend ages 8 and up."
  },
  {
    question: "Do I need a fancy computer?",
    answer: "Nope! If your computer can browse the web, you can use Code Asthram. It works on Chromebooks, laptops, and desktops."
  },
  {
    question: "Is this like, real coding?",
    answer: "Totally! You start with blocks, but you learn the real ideas behind coding. You can even switch to JavaScript mode to see the real text-based code!"
  },
  {
    question: "Can I share my projects?",
    answer: "Yes! You can share your creations with your friends and family with a special link. Show off your awesome games and animations!"
  },
  {
    question: "Are there leaderboards or competitions?",
    answer: "We have fun weekly challenges and a leaderboard for our Pro members. Compete with other coders and earn cool badges for your profile!"
  },
  {
    question: "What if I get stuck on a puzzle?",
    answer: "Don't worry, it happens to everyone! Our AI assistant, Astro, can give you a little hint to get you going again. Plus, you can ask for help in the community forums."
  }
];

export default function Faq() {
  return (
    <div className="py-24 sm:py-32 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-light-text dark:text-dark-text sm:text-6xl">
            Quest-ions & Answers
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-700 dark:text-gray-200">
            Your adventure guide to Code Asthram! If you can't find your answer,{' '}
            <Link to="/contact" className="font-bold text-primary hover:underline">
              send a raven
            </Link>
            .
          </p>
        </div>
        <div className="mt-20 max-w-3xl mx-auto">
          <dl className="space-y-4">
            {faqs.map((faq) => (
              <Disclosure as="div" key={faq.question} className="">
                {({ open }) => (
                  <div className="bg-light-card dark:bg-dark-card p-2 rounded-3xl shadow-lg">
                    <dt className="text-lg">
                      <Disclosure.Button className="flex w-full items-center justify-between text-left p-4 rounded-2xl bg-primary/10 dark:bg-primary/20">
                        <span className="font-bold text-light-text dark:text-dark-text">{faq.question}</span>
                        <span className="ml-6 flex h-7 items-center">
                          <FaChevronDown
                            className={`${
                              open ? '-rotate-180 text-accent' : 'rotate-0 text-primary'
                            } h-6 w-6 transform transition-transform duration-300`}
                          />
                        </span>
                      </Disclosure.Button>
                    </dt>
                    <AnimatePresence>
                      {open && (
                        <Disclosure.Panel
                          as={motion.dd}
                          static
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                         <div className="p-4 text-base text-gray-600 dark:text-gray-300">
                          {faq.answer}
                         </div>
                        </Disclosure.Panel>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
