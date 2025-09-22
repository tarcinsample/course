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
  },
  {
    question: "What programming languages are taught?",
    answer: "Our platform starts with a visual, block-based language similar to Scratch, which teaches fundamental programming concepts. Students can then seamlessly transition to text-based coding with JavaScript, a versatile and widely-used language."
  },
  {
    question: "Do you offer a trial or a free version?",
    answer: "Yes, we offer a 'Free' plan with basic features that is free forever. All our paid plans (Pro and Institution) also start with a 14-day free trial, so you can explore all the features before committing."
  },
  {
    question: "How does the AI-powered guidance work?",
    answer: "Our AI assistant analyzes a student's code in real-time. If it detects a common error or a point where the student might be stuck, it provides contextual hints and suggestions, guiding them toward a solution without giving the answer away."
  }
];

export default function Faq() {
  return (
    <div className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h1 className="text-4xl font-extrabold text-light-text dark:text-dark-text sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Everything you need to know about Code Asthram. If you can’t find the answer here, feel free to{' '}
            <Link to="/contact" className="font-medium text-primary hover:text-primary-hover">
              contact us
            </Link>
            .
          </p>
        </div>
        <div className="mt-20 max-w-3xl mx-auto">
          <dl className="space-y-4">
            {faqs.map((faq) => (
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
        </div>
      </div>
    </div>
  );
}
