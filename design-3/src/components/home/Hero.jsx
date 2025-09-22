import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaChartBar, FaUserCheck } from 'react-icons/fa';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
};

const Dashboard = () => (
  <motion.div
    className="bg-light-card dark:bg-dark-card rounded-lg shadow-2xl p-4 border border-light-border dark:border-dark-border"
    variants={containerVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
  >
    <div className="flex justify-between items-center mb-4">
      <h3 className="font-bold text-light-text dark:text-dark-text">Teacher Dashboard</h3>
      <FaChartBar className="text-accent" />
    </div>
    <div className="grid grid-cols-2 gap-4 text-sm">
      <motion.div variants={itemVariants} className="bg-light-bg dark:bg-dark-bg p-3 rounded">
        <p className="text-gray-500 dark:text-gray-400">Active Students</p>
        <p className="font-bold text-2xl text-light-text dark:text-dark-text">28/32</p>
      </motion.div>
      <motion.div variants={itemVariants} className="bg-light-bg dark:bg-dark-bg p-3 rounded">
        <p className="text-gray-500 dark:text-gray-400">Completion Rate</p>
        <p className="font-bold text-2xl text-light-text dark:text-dark-text">87%</p>
      </motion.div>
    </div>
    <div className="mt-4">
        <h4 className="font-semibold text-sm mb-2 text-light-text dark:text-dark-text">Class Progress</h4>
        <motion.div variants={itemVariants} className="space-y-2">
            {['Alice', 'Bob', 'Charlie'].map((name, i) => (
                <div key={name} className="text-sm">
                    <p className="text-gray-600 dark:text-gray-300">{name}</p>
                    <div className="bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                        <motion.div
                            className="bg-accent h-2.5 rounded-full"
                            style={{ width: `${80 + i*8}%` }}
                            initial={{width: '0%'}}
                            animate={{width: `${80 + i*8}%`}}
                            transition={{duration: 1, delay: 0.5 + i*0.2}}
                        />
                    </div>
                </div>
            ))}
        </motion.div>
    </div>
     <motion.div variants={itemVariants} className="mt-4 p-3 bg-light-bg dark:bg-dark-bg rounded">
        <h4 className="font-semibold text-sm mb-2 text-light-text dark:text-dark-text">Recent Activity</h4>
        <div className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2">
            <FaUserCheck className="text-green-500" />
            <p><strong>David</strong> just completed 'Advanced Loops'.</p>
        </div>
    </motion.div>
  </motion.div>
);

export default function Hero() {
  return (
    <div className="py-24 sm:py-32 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-extrabold tracking-tight text-light-text dark:text-dark-text sm:text-5xl lg:text-6xl"
            >
              Data-Driven CS Education for Your District
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-gray-600 dark:text-gray-400"
            >
              Empower your teachers with the tools they need to deliver an exceptional computer science curriculum. Track student progress, identify learning gaps, and drive measurable outcomes.
            </motion.p>
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-hover"
              >
                Request a Quote
                <FaArrowRight className="ml-2" />
              </Link>
              <Link
                to="/demo"
                className="inline-flex items-center justify-center rounded-md px-6 py-3 text-base font-semibold text-primary ring-2 ring-inset ring-primary hover:bg-primary/10"
              >
                View a Demo
              </Link>
            </motion.div>
          </motion.div>

          <div className="relative">
            <Dashboard />
          </div>
        </div>
      </div>
    </div>
  );
}
