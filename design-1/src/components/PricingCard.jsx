import { FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function PricingCard({ plan, isAnnual, onCtaClick }) {
  const price = isAnnual ? plan.price.annual : plan.price.monthly;
  const isFeatured = plan.name === 'Pro';

  return (
    <motion.div
      className={`relative border rounded-lg p-8 flex flex-col ${isFeatured ? 'border-primary ring-2 ring-primary' : 'border-light-border dark:border-dark-border'}`}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      {isFeatured && (
        <div className="absolute top-0 -translate-y-1/2 bg-primary text-white px-3 py-1 text-sm font-semibold rounded-full">
          Most Popular
        </div>
      )}
      <h3 className="text-2xl font-semibold text-light-text dark:text-dark-text">{plan.name}</h3>
      <p className="mt-4 text-gray-500 dark:text-gray-400">{plan.description}</p>
      <div className="mt-6">
        <span className="text-4xl font-extrabold text-light-text dark:text-dark-text">{price}</span>
        <span className="text-base font-medium text-gray-500 dark:text-gray-400">
          {plan.name !== 'Institution' ? (isAnnual ? '/user/year' : '/user/mo') : ''}
        </span>
      </div>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{plan.billing_notice}</p>

      <button
        onClick={onCtaClick}
        className={`mt-8 w-full py-3 px-6 text-base font-medium rounded-md ${isFeatured ? 'bg-primary text-white hover:bg-primary-hover' : 'bg-indigo-100 text-primary hover:bg-indigo-200 dark:bg-indigo-900/50 dark:hover:bg-indigo-900'}`}
      >
        {plan.cta}
      </button>

      <ul className="mt-8 space-y-4 text-sm text-gray-600 dark:text-gray-300">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start">
            <FaCheckCircle className="flex-shrink-0 h-5 w-5 text-green-500 mt-1" aria-hidden="true" />
            <span className="ml-3">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
