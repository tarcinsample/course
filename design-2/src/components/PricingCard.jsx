import { FaCheckCircle, FaStar } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function PricingCard({ plan, isAnnual, onCtaClick }) {
  const price = isAnnual ? plan.price.annual : plan.price.monthly;
  const isFeatured = plan.name === 'Pro';

  return (
    <motion.div
      className={`relative border-4 rounded-4xl p-8 flex flex-col text-center shadow-lg ${isFeatured ? 'border-secondary' : 'border-primary'}`}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
    >
      {isFeatured && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-secondary text-white px-4 py-1 text-sm font-bold rounded-full flex items-center gap-2">
          <FaStar />
          Most Popular
        </div>
      )}
      <h3 className="text-3xl font-extrabold text-light-text dark:text-dark-text">{plan.name}</h3>
      <p className="mt-4 text-gray-700 dark:text-gray-200">{plan.description}</p>
      <div className="mt-6">
        <span className="text-5xl font-extrabold text-light-text dark:text-dark-text">{price}</span>
        <span className="text-base font-medium text-gray-600 dark:text-gray-300">
          {plan.name !== 'Institution' ? (isAnnual ? '/year' : '/month') : ''}
        </span>
      </div>

      <motion.button
        onClick={onCtaClick}
        className={`mt-8 w-full py-3 px-6 text-lg font-bold rounded-full shadow-md ${isFeatured ? 'bg-secondary text-white' : 'bg-primary text-white'}`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {plan.cta}
      </motion.button>

      <ul className="mt-8 space-y-4 text-left text-gray-700 dark:text-gray-200">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start">
            <FaCheckCircle className="flex-shrink-0 h-6 w-6 text-green-500 mt-1" aria-hidden="true" />
            <span className="ml-3">{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
