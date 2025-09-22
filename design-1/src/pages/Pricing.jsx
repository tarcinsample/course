import { useState } from 'react';
import PricingCard from '../components/PricingCard';
import { motion } from 'framer-motion';
import { Switch } from '@headlessui/react';

const plans = [
  {
    name: 'Free',
    price: { monthly: '$0', annual: '$0' },
    description: 'Perfect for individuals and hobbyists to get started.',
    billing_notice: 'Free forever. No credit card required.',
    cta: 'Start for Free',
    features: [
      'Access to basic block library',
      'Up to 3 projects',
      'Community forum support',
      'JavaScript mode',
    ],
  },
  {
    name: 'Pro',
    price: { monthly: '$12', annual: '$120' },
    description: 'For serious learners, educators, and power users.',
    billing_notice: 'Billed monthly or annually.',
    cta: 'Start Pro Trial',
    features: [
      'Everything in Free, plus:',
      'Full block and component library',
      'Unlimited projects',
      'AI-powered code assistant',
      'Real-time collaboration',
      'Priority email support',
    ],
  },
  {
    name: 'Institution',
    price: { monthly: 'Custom', annual: 'Custom' },
    description: 'For schools, districts, and organizations.',
    billing_notice: 'Customized to your needs.',
    cta: 'Contact Sales',
    features: [
      'Everything in Pro, plus:',
      'Centralized student management',
      'Advanced teacher dashboards',
      'Custom curriculum development',
      'Single Sign-On (SSO)',
      'Dedicated account manager',
    ],
  },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  // In a real app, the openModal function would be passed via props or context
  const handleCtaClick = (planName) => {
    if (planName === 'Institution') {
        // In a real app, this would navigate to /contact
        console.log('Contacting sales...');
    } else {
        // In a real app, this would open a signup modal
        console.log(`Opening signup modal for ${planName}...`);
        alert(`Signup for ${planName}`);
    }
  };

  return (
    <div className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-light-text dark:text-dark-text sm:text-5xl">
            Pricing Plans
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Choose the perfect plan for your needs. All plans start with a 14-day free trial.
          </p>
        </div>

        <div className="mt-16 flex justify-center items-center space-x-4">
          <span className={`font-medium ${!isAnnual ? 'text-primary' : 'text-gray-500'}`}>Monthly</span>
          <Switch
            checked={isAnnual}
            onChange={setIsAnnual}
            className={classNames(
              isAnnual ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700',
              'relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary'
            )}
          >
            <span className="sr-only">Use setting</span>
            <span
              aria-hidden="true"
              className={classNames(
                isAnnual ? 'translate-x-5' : 'translate-x-0',
                'pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200'
              )}
            />
          </Switch>
          <span className={`font-medium ${isAnnual ? 'text-primary' : 'text-gray-500'}`}>
            Annual
            <span className="ml-2 inline-block bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              Save 20%
            </span>
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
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
