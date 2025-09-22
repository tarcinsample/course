import { Disclosure } from '@headlessui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: "What age group is Code Asthram for?",
    answer: "Code Asthram is designed for students from elementary school through high school (ages 8-18). Our block-based system is perfect for beginners, while the JavaScript mode provides a challenge for more advanced students."
  },
  {
    question: "Is Code Asthram compatible with our school's devices?",
    answer: "Yes! Our platform is web-based and runs on any modern browser, making it compatible with Chromebooks, iPads, PCs, and Macs. No installation is required."
  },
  {
    question: "How do you ensure student data privacy?",
    answer: "We are fully COPPA and FERPA compliant. Student privacy is our top priority. We do not collect personally identifiable information without consent, and all data is encrypted and securely stored."
  },
    {
    question: "Can I track my students' progress?",
    answer: "Absolutely. Our Institution and Pro plans come with a comprehensive teacher dashboard that allows you to monitor student progress, view their projects, and identify areas where they might need help."
  }
];

export default function FaqSection() {
  return (
    <div className="bg-light-bg dark:bg-dark-bg py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-3xl font-extrabold text-light-text dark:text-dark-text sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            Can’t find the answer you’re looking for? Reach out to our{' '}
            <Link to="/contact" className="font-medium text-primary hover:text-primary-hover">
              customer support
            </Link>{' '}
            team.
          </p>
        </div>
        <div className="mt-12 max-w-3xl mx-auto">
          <dl className="space-y-4">
            {faqs.slice(0, 3).map((faq) => (
              <Disclosure as="div" key={faq.question} className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-sm">
                {({ open }) => (
                  <>
                    <dt className="text-lg">
                      <Disclosure.Button className="flex w-full items-start justify-between text-left text-light-text dark:text-dark-text">
                        <span className="font-medium">{faq.question}</span>
                        <span className="ml-6 flex h-7 items-center">
                          <FaChevronDown
                            className={`${
                              open ? '-rotate-180' : 'rotate-0'
                            } h-6 w-6 transform transition-transform duration-200`}
                          />
                        </span>
                      </Disclosure.Button>
                    </dt>
                    <AnimatePresence>
                      {open && (
                        <Disclosure.Panel
                          as={motion.dd}
                          static
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.3, ease: 'easeOut' }}
                          className="mt-4 text-base text-gray-500 dark:text-gray-400"
                        >
                          {faq.answer}
                        </Disclosure.Panel>
                      )}
                    </AnimatePresence>
                  </>
                )}
              </Disclosure>
            ))}
          </dl>
          <div className="mt-8 text-center">
             <Link to="/faq" className="text-primary hover:text-primary-hover font-medium">
                See all questions &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
