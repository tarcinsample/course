import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';

const plans = [
  {
    name: 'Free',
    price: '$0',
    description: 'For individuals and small groups getting started.',
    features: ['Basic block library', 'Community support'],
  },
  {
    name: 'Pro',
    price: '$12',
    description: 'For advanced learners and educators.',
    features: ['Full block library', 'AI assistant', 'Priority support'],
  },
  {
    name: 'Institution',
    price: 'Custom',
    description: 'For schools and districts.',
    features: ['Admin dashboard', 'Custom branding', 'Dedicated support'],
  },
];

const cardVariants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: 'easeOut'
    }
  }
};

export default function PricingPreview() {
  return (
    <div className="py-24 sm:py-32 bg-white dark:bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-light-text dark:text-dark-text sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            Choose the plan that's right for you. No hidden fees, ever.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className="border border-light-border dark:border-dark-border rounded-lg p-8 flex flex-col"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              custom={index}
            >
              <h3 className="text-2xl font-semibold text-light-text dark:text-dark-text">{plan.name}</h3>
              <p className="mt-4 text-gray-500 dark:text-gray-400">{plan.description}</p>
              <div className="mt-6">
                <span className="text-4xl font-extrabold text-light-text dark:text-dark-text">{plan.price}</span>
                {plan.name !== 'Institution' && <span className="text-base font-medium text-gray-500 dark:text-gray-400">/user/mo</span>}
              </div>
              <ul className="mt-6 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center">
                    <FaCheckCircle className="flex-shrink-0 h-5 w-5 text-green-500" aria-hidden="true" />
                    <span className="ml-3 text-base text-gray-500 dark:text-gray-400">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/pricing"
            className="inline-block rounded-md bg-primary px-8 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            View Full Pricing
          </Link>
        </div>
      </div>
    </div>
  );
}
