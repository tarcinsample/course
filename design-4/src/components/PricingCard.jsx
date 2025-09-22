import { FaArrowRight } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function PricingCard({ plan, isAnnual, onCtaClick }) {
  const price = isAnnual ? plan.price.annual : plan.price.monthly;
  const isFeatured = plan.name === 'Pro';

  return (
    <motion.div
      className={`relative border rounded-2xl p-8 flex flex-col bg-glass-dark backdrop-blur-md transition-all duration-300 ${isFeatured ? 'border-primary shadow-glow-primary' : 'border-white/10'}`}
      whileHover={{ y: -10, transition: { duration: 0.2 }, borderColor: '#00f6ff' }}
    >
      <h3 className="font-display text-3xl font-bold text-dark-text uppercase tracking-widest">{plan.name}</h3>
      <p className="mt-4 text-gray-400 h-12">{plan.description}</p>

      <div className="mt-6">
        <span className="font-display text-5xl font-bold text-dark-text">{price}</span>
        <span className="text-base font-medium text-gray-400">
          {plan.name !== 'Custom' ? (isAnnual ? '/yr' : '/mo') : ''}
        </span>
      </div>

      <button
        onClick={onCtaClick}
        className={`mt-8 w-full py-3 px-6 text-sm font-bold uppercase tracking-widest rounded-md transition-all duration-300 ${isFeatured ? 'bg-primary text-dark-bg hover:shadow-glow-primary' : 'bg-white/10 text-dark-text hover:bg-white/20'}`}
      >
        {plan.cta}
      </button>

      <ul className="mt-8 space-y-3 text-sm text-gray-300">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <FaArrowRight className="text-primary" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
