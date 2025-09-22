import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaCubes, FaPalette, FaShareAlt } from 'react-icons/fa';

const features = [
  {
    name: 'Generative Toolkit',
    description: 'A powerful suite of tools to create generative art, complex patterns, and interactive systems.',
    icon: FaCubes,
  },
  {
    name: 'Real-time Rendering',
    description: 'See your creations come to life instantly with our high-performance, real-time rendering engine.',
    icon: FaPalette,
  },
  {
    name: 'Showcase & Share',
    description: 'Publish your work to a personal gallery and share it with a global community of creators.',
    icon: FaShareAlt,
  },
];

const FeatureCard = ({ feature, i }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);

  return (
    <section ref={ref} className="h-screen flex items-center justify-center">
      <motion.div style={{ y }} className="relative w-full max-w-4xl mx-auto">
        <div className="relative bg-glass-dark backdrop-blur-xl border border-white/10 rounded-2xl p-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center shadow-2xl">
          <div className="md:col-span-1 flex justify-center">
            <feature.icon className="h-24 w-24 text-primary" />
          </div>
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl font-bold uppercase tracking-wider text-dark-text">{feature.name}</h3>
            <p className="mt-4 text-lg text-gray-300">{feature.description}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function FeatureSection() {
  return (
    <div className="relative z-10 bg-dark-bg py-20">
      {features.map((feature, i) => (
        <FeatureCard key={feature.name} feature={feature} i={i} />
      ))}
    </div>
  );
}
