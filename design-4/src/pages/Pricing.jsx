import { useState } from 'react';
import PricingCard from '../components/PricingCard';
import { motion } from 'framer-motion';
import { Switch } from '@headlessui/react';

const plans = [
  {
    name: 'Creator',
    price: { monthly: '$10', annual: '$100' },
    description: 'For individuals ready to create.',
    cta: 'Select Plan',
    features: [
      'Core creative toolset',
      '5GB asset storage',
      'Community access',
    ],
  },
  {
    name: 'Pro',
    price: { monthly: '$25', annual: '$250' },
    description: 'For professionals pushing the limits.',
    cta: 'Select Plan',
    features: [
      'Full creative toolset',
      '50GB asset storage',
      'Collaboration tools',
      'Priority support',
    ],
  },
  {
    name: 'Custom',
    price: { monthly: 'Custom', annual: 'Custom' },
    description: 'For teams and enterprises.',
    cta: 'Contact Us',
    features: [
      'Volume licensing',
      'Dedicated infrastructure',
      'Enterprise-grade security',
      'Custom integrations',
    ],
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const handleCtaClick = (planName) => {
     alert(`Selected plan: ${planName}`);
  };

  return (
    <div className="relative py-32 sm:py-40 min-h-screen overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-dark-bg z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-primary animate-gradient-pan opacity-20" style={{backgroundSize: '400% 400%'}} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
            <h1 className="font-display text-5xl font-black text-dark-text sm:text-6xl uppercase tracking-widest">
                Join the Grid
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-300">
                Unlock your creative potential. Choose your tier.
            </p>
            </div>

            <div className="mt-16 flex justify-center items-center space-x-4">
            <span className={`font-display text-lg font-bold uppercase tracking-widest ${!isAnnual ? 'text-primary' : 'text-gray-400'}`}>Monthly</span>
            <Switch
                checked={isAnnual}
                onChange={setIsAnnual}
                className="relative inline-flex flex-shrink-0 h-8 w-16 cursor-pointer rounded-full border-2 border-white/20 transition-colors duration-200 ease-in-out focus:outline-none"
            >
                <span
                aria-hidden="true"
                className={`${isAnnual ? 'translate-x-8' : 'translate-x-0'}
                    pointer-events-none inline-block h-7 w-7 transform rounded-full bg-primary shadow-lg ring-0 transition duration-200 ease-in-out`}
                />
            </Switch>
            <span className={`font-display text-lg font-bold uppercase tracking-widest ${isAnnual ? 'text-primary' : 'text-gray-400'}`}>Annual</span>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 items-start">
            {plans.map((plan) => (
                <PricingCard
                key={plan.name}
                plan={plan}
                isAnnual={isAnnual}
                onCtaClick={() => handleCtaClick(plan.name)}
                />
            ))}
            </div>
      </div>
    </div>
  );
}
