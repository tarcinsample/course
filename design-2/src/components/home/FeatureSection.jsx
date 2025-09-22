import { motion } from 'framer-motion';
import { FaPaintBrush, FaGamepad, FaUsers, FaLightbulb, FaCode, FaShieldAlt } from 'react-icons/fa';

const features = [
  {
    name: 'Build Cool Games',
    description: 'Create your own characters and build awesome games you can play with friends!',
    icon: FaGamepad,
    color: 'text-red-500',
  },
  {
    name: 'Make Art & Animations',
    description: 'Bring your ideas to life with colorful drawings and amazing moving pictures.',
    icon: FaPaintBrush,
    color: 'text-yellow-500',
  },
  {
    name: 'Team Up with Friends',
    description: 'Work together on super secret projects and build something amazing as a team.',
    icon: FaUsers,
    color: 'text-green-500',
  },
  {
    name: 'Unlock Your Genius',
    description: 'Solve tricky puzzles and become a coding wizard with our fun challenges.',
    icon: FaLightbulb,
    color: 'text-blue-500',
  },
  {
    name: 'Level Up to JavaScript',
    description: 'When you\'re ready, switch to text-mode and see the real code behind the blocks!',
    icon: FaCode,
    color: 'text-indigo-500',
  },
  {
    name: 'Play in a Safe Space',
    description: 'Our playground is super safe and secure, so you can focus on having fun.',
    icon: FaShieldAlt,
    color: 'text-purple-500',
  },
];

const cardVariants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 15,
    },
  },
};

export default function FeatureSection() {
  return (
    <div className="py-24 sm:py-32 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-primary font-bold tracking-wide uppercase">Super Powers</h2>
          <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-light-text dark:text-dark-text sm:text-5xl">
            What will you create?
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-700 dark:text-gray-200 lg:mx-auto">
            Code Asthram gives you the tools to build anything you can imagine.
          </p>
        </div>

        <div className="mt-20">
          <dl className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                className="text-center bg-light-card dark:bg-dark-card p-8 rounded-4xl shadow-lg"
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                custom={index}
              >
                <dt>
                  <div className="flex items-center justify-center">
                    <feature.icon className={`h-20 w-20 ${feature.color}`} aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-2xl leading-6 font-bold text-light-text dark:text-dark-text">{feature.name}</p>
                </dt>
                <dd className="mt-2 text-base text-gray-600 dark:text-gray-300">{feature.description}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
