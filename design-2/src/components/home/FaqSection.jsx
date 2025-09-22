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
];

export default function FaqSection() {
  return (
    <div className="bg-light-bg dark:bg-dark-bg py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-extrabold text-light-text dark:text-dark-text sm:text-5xl">
            Got Questions?
          </h2>
          <p className="mt-4 text-lg text-gray-700 dark:text-gray-200">
            We've got answers! If you don't see your question,{' '}
            <Link to="/contact" className="font-bold text-primary hover:underline">
              ask our team
            </Link>
            .
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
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
