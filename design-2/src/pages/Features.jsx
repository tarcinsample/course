import { motion } from 'framer-motion';
import { FaCode, FaRobot, FaChartBar, FaUsers, FaPuzzlePiece, FaShieldAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const features = [
  {
    name: 'Visual Block-Based Coding',
    description: 'Our intuitive drag-and-drop interface removes the intimidation of syntax, allowing students to focus on computational thinking and logic. It\'s the perfect foundation for building confidence and a love for coding.',
    icon: FaPuzzlePiece,
    image: '/shared/assets/screenshot-1.png',
  },
  {
    name: 'Seamless Text-Based Transition',
    description: 'When students are ready, they can switch to JavaScript mode with a single click. The blocks they wrote are instantly converted to clean, readable code, bridging the gap between visual and text-based programming.',
    icon: FaCode,
    image: '/shared/assets/screenshot-2.png',
  },
  {
    name: 'AI-Powered Guidance',
    description: 'Our friendly AI assistant, "Astro," provides contextual hints and debugging help. It doesn\'t give away the answer but guides students to find their own solutions, fostering resilience and problem-solving skills.',
    icon: FaRobot,
    image: '/shared/assets/screenshot-1.png',
  },
  {
    name: 'Powerful Teacher Dashboards',
    description: 'Get a comprehensive overview of your classroom\'s progress. Our analytics dashboard helps you identify which students are excelling and who might need extra support, complete with assignment tracking and grading tools.',
    icon: FaChartBar,
    image: '/shared/assets/screenshot-2.png',
  },
];

const Feature = ({ feature, index }) => {
  const isOdd = index % 2 !== 0;
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      <div className={`p-8 ${isOdd ? 'md:order-last' : ''}`}>
        <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
          <feature.icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-6 text-2xl font-bold text-light-text dark:text-dark-text">{feature.name}</h3>
        <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">{feature.description}</p>
      </div>
      <div className="p-8">
        <img src={feature.image} alt={feature.name} className="rounded-lg shadow-xl ring-1 ring-black/10" />
      </div>
    </motion.div>
  );
};

export default function Features() {
  return (
    <div className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-light-text dark:text-dark-text sm:text-5xl">
            A Powerful Platform for Modern Learning
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            Discover the tools that make Code Asthram the best choice for educators and students alike.
          </p>
        </div>

        <div className="mt-20 space-y-24">
          {features.map((feature, index) => (
            <Feature key={feature.name} feature={feature} index={index} />
          ))}
        </div>

        <div className="mt-24 text-center">
            <Link
                to="/pricing"
                className="inline-block rounded-md bg-primary px-8 py-4 text-lg font-semibold text-white shadow-sm hover:bg-primary-hover"
            >
                Start Your Free Trial
            </Link>
        </div>
      </div>
    </div>
  );
}
