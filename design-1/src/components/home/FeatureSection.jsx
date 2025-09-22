import { motion } from 'framer-motion';
import { FaCode, FaRobot, FaChartBar, FaUsers, FaPuzzlePiece, FaShieldAlt } from 'react-icons/fa';

const features = [
  {
    name: 'Visual Block-Based Coding',
    description: 'An intuitive drag-and-drop interface that makes learning programming concepts easy and fun.',
    icon: FaPuzzlePiece,
  },
  {
    name: 'AI-Powered Guidance',
    description: 'Our smart assistant provides hints and feedback to help students overcome challenges.',
    icon: FaRobot,
  },
  {
    name: 'Real-Time Collaboration',
    description: 'Students can work together on projects in real-time, fostering teamwork and communication.',
    icon: FaUsers,
  },
  {
    name: 'Teacher Dashboards',
    description: 'Track student progress, manage classrooms, and gain valuable insights with our powerful analytics tools.',
    icon: FaChartBar,
  },
  {
    name: 'JavaScript Mode',
    description: 'Seamlessly transition from blocks to real-world text-based coding with our integrated JavaScript editor.',
    icon: FaCode,
  },
  {
    name: 'Safe & Secure',
    description: 'A COPPA-compliant and secure platform you can trust for your students.',
    icon: FaShieldAlt,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

export default function FeatureSection() {
  return (
    <div className="py-24 sm:py-32 bg-white dark:bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-primary font-semibold tracking-wide uppercase">Features</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-light-text dark:text-dark-text sm:text-4xl">
            Everything You Need to Inspire Learning
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Our platform is packed with features designed to engage students and empower educators.
          </p>
        </div>

        <motion.div
          className="mt-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <dl className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <motion.div key={feature.name} className="relative" variants={itemVariants}>
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-lg leading-6 font-medium text-light-text dark:text-dark-text">{feature.name}</p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">{feature.description}</dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
    </div>
  );
}
