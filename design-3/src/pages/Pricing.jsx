import { Link } from 'react-router-dom';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';

const plans = [
  {
    name: 'Teacher',
    price: '$25',
    price_desc: '/teacher/month',
    description: 'For individual teachers to use in their classroom.',
    cta: 'Get Started',
    features: [
      'Up to 35 students',
      'Access to core curriculum',
      'Basic teacher dashboard',
      'Email support',
    ],
  },
  {
    name: 'School',
    price: 'Custom',
    price_desc: '',
    description: 'For school-wide implementation and support.',
    cta: 'Request a Quote',
    features: [
      'Everything in Teacher, plus:',
      'Unlimited students & teachers',
      'Full curriculum access',
      'Advanced analytics & reporting',
      'LMS Integration',
      'Professional development',
    ],
  },
  {
    name: 'District',
    price: 'Custom',
    price_desc: '',
    description: 'A comprehensive solution for your entire district.',
    cta: 'Contact Sales',
    features: [
      'Everything in School, plus:',
      'District-level analytics',
      'Custom curriculum mapping',
      'Single Sign-On (SSO)',
      'Dedicated success manager',
    ],
  },
];

export default function Pricing() {
  return (
    <div className="py-24 sm:py-32 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-light-text dark:text-dark-text sm:text-5xl">
            Flexible Plans for Educators
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            We offer transparent pricing for individual classrooms, schools, and districts. Find the plan that fits your institution's needs.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className={`rounded-lg p-8 flex flex-col border ${plan.name === 'School' ? 'bg-light-card dark:bg-dark-card border-accent shadow-2xl' : 'bg-light-card/50 dark:bg-dark-card/50 border-light-border dark:border-dark-border'}`}>
              <h3 className="text-2xl font-semibold text-light-text dark:text-dark-text">{plan.name}</h3>
              <p className="mt-4 text-gray-500 dark:text-gray-400 h-12">{plan.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-light-text dark:text-dark-text">{plan.price}</span>
                <span className="text-base font-medium text-gray-500 dark:text-gray-400">{plan.price_desc}</span>
              </div>

              <Link
                to="/contact"
                className={`mt-8 w-full inline-flex items-center justify-center py-3 px-6 text-base font-medium rounded-md ${plan.name === 'School' ? 'bg-accent text-white hover:bg-accent-hover' : 'bg-primary text-white hover:bg-primary-hover'}`}
              >
                {plan.cta} <FaArrowRight className="ml-2" />
              </Link>

              <ul className="mt-8 space-y-4 text-sm text-gray-600 dark:text-gray-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <FaCheckCircle className="flex-shrink-0 h-5 w-5 text-green-500 mt-0.5" aria-hidden="true" />
                    <span className="ml-3">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
