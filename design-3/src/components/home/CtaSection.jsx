import { Link } from 'react-router-dom';

export default function CtaSection() {
  return (
    <div className="bg-white dark:bg-dark-card">
      <div className="max-w-4xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold text-light-text dark:text-dark-text sm:text-4xl">
          <span className="block">Ready to dive in?</span>
          <span className="block text-primary">Start your coding adventure today.</span>
        </h2>
        <p className="mt-4 text-lg leading-6 text-gray-500 dark:text-gray-400">
          Join thousands of schools and students who are building the future with Code Asthram.
        </p>
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-md shadow">
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-hover"
            >
              Get started for free
            </Link>
          </div>
          <div className="ml-3 inline-flex">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary bg-indigo-100 dark:bg-indigo-900/50 hover:bg-indigo-200 dark:hover:bg-indigo-900"
            >
              Contact sales
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
