import { motion } from 'framer-motion';
import { FaBook, FaChartPie, FaTools, FaUsersCog, FaShieldAlt, FaPuzzlePiece } from 'react-icons/fa';

const features = [
  {
    name: 'Standards-Aligned Curriculum',
    description: 'Our curriculum is aligned with CSTA and ISTE standards, ensuring students meet key learning objectives.',
    icon: FaBook,
  },
  {
    name: 'Actionable Student Analytics',
    description: 'Track progress at the student, class, or school level with our powerful, easy-to-use analytics dashboard.',
    icon: FaChartPie,
  },
  {
    name: 'Teacher Tools & Resources',
    description: 'Access lesson plans, teaching guides, and professional development resources to support your instruction.',
    icon: FaTools,
  },
  {
    name: 'Classroom & Roster Management',
    description: 'Easily set up classrooms, manage student rosters, and assign coursework tailored to your needs.',
    icon: FaUsersCog,
  },
  {
    name: 'Seamless LMS Integration',
    description: 'Integrate with popular Learning Management Systems like Google Classroom, Canvas, and Clever.',
    icon: FaPuzzlePiece,
  },
  {
    name: 'COPPA & FERPA Compliant',
    description: 'We prioritize student data privacy and security, with full compliance with federal regulations.',
    icon: FaShieldAlt,
  },
];

export default function FeatureSection() {
  return (
    <div className="py-24 sm:py-32 bg-white dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base text-accent font-semibold tracking-wide uppercase">Built for Education</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-light-text dark:text-dark-text sm:text-4xl">
            A Solution Your Entire District Can Trust
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 dark:text-gray-400 lg:mx-auto">
            Provide your educators with the tools and support they need to deliver a world-class computer science education.
          </p>
        </div>

        <div className="mt-20">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <motion.div
                key={feature.name}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5 }}
              >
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
        </div>
      </div>
    </div>
  );
}
