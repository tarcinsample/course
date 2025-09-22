import { useState } from 'react';
import PricingCard from '../components/PricingCard';
import { motion } from 'framer-motion';
import { Switch } from '@headlessui/react';

const plans = [
  {
    name: 'Spark',
    price: { monthly: '$0', annual: '$0' },
    description: 'Perfect for starting your first coding adventure!',
    cta: 'Start for Free!',
    features: [
      'Basic block library',
      'Up to 3 awesome projects',
      'Community forum access',
    ],
  },
  {
    name: 'Pro',
    price: { monthly: '$15', annual: '$150' },
    description: 'For coding superstars who want all the cool tools.',
    cta: 'Go Pro!',
    features: [
      'Everything in Spark, plus:',
      'Full block and component library',
      'Unlimited amazing projects',
      'AI-powered "Astro" assistant',
      'Unlock special characters & themes',
    ],
  },
  {
    name: 'Classroom',
    price: { monthly: 'Custom', annual: 'Custom' },
    description: 'For schools and groups ready for an epic coding quest.',
    cta: 'Assemble Your Team!',
    features: [
      'Everything in Pro, plus:',
      'Super-powered teacher dashboard',
      'Manage all your students',
      'Custom learning quests',
      'Top-secret special support',
    ],
  },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  const handleCtaClick = (planName) => {
     alert(`Let's get ${planName}!`);
  };

  return (
    <div className="py-24 sm:py-32 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-light-text dark:text-dark-text sm:text-6xl">
            Pick Your Power-Up!
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-700 dark:text-gray-200">
            Choose your plan and get ready for an adventure in coding!
          </p>
        </div>

        <div className="mt-16 flex justify-center items-center space-x-4">
          <span className={`text-xl font-bold ${!isAnnual ? 'text-accent' : 'text-gray-500'}`}>Monthly</span>
          <Switch
            checked={isAnnual}
            onChange={setIsAnnual}
            className={classNames(
              isAnnual ? 'bg-accent' : 'bg-primary',
              'relative inline-flex flex-shrink-0 h-10 w-20 border-4 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none'
            )}
          >
            <span
              aria-hidden="true"
              className={classNames(
                isAnnual ? 'translate-x-10' : 'translate-x-0',
                'pointer-events-none inline-block h-8 w-8 rounded-full bg-white shadow-lg transform ring-0 transition ease-in-out duration-200'
              )}
            />
          </Switch>
          <span className={`text-xl font-bold ${isAnnual ? 'text-accent' : 'text-gray-500'}`}>
            Yearly
            <span className="ml-2 inline-block bg-yellow-300 text-yellow-900 text-sm font-bold px-3 py-1 rounded-full animate-pulse">
              2 Months Free!
            </span>
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-3 items-start">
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
