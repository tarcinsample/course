import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';

const codeBlocks = [
  { id: 1, text: 'WHEN play_button CLICKED', color: 'bg-green-500' },
  { id: 2, text: 'CREATE sprite AT (0, 0)', color: 'bg-blue-500', indent: 1 },
  { id: 3, text: 'REPEAT 4 TIMES', color: 'bg-yellow-500', indent: 1 },
  { id: 4, text: 'MOVE sprite 100 STEPS', color: 'bg-blue-500', indent: 2 },
  { id: 5, text: 'TURN sprite 90 DEGREES', color: 'bg-blue-500', indent: 2 },
  { id: 6, text: 'END REPEAT', color: 'bg-yellow-500', indent: 1 },
];

const spriteVariants = {
  initial: { x: 0, y: 0, rotate: 0 },
  animate: {
    x: [0, 100, 100, 100, 0, 0],
    y: [0, 0, 100, 100, 100, 0],
    rotate: [0, 0, 90, 180, 270, 360],
    transition: { duration: 4, ease: "linear" }
  }
}

export default function Demo() {
  const [isRunning, setIsRunning] = useState(false);
  const [key, setKey] = useState(0);

  const handleRun = () => {
    setIsRunning(true);
    setKey(prevKey => prevKey + 1); // Reset animation by changing key
    setTimeout(() => setIsRunning(false), 4000); // Animation duration
  };

  return (
    <div className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold text-light-text dark:text-dark-text sm:text-5xl">
            Interactive Playground
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
            See Code Asthram in action. Click the "Run" button to see the code execute.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Code Area */}
          <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-lg">
            <h2 className="text-xl font-bold mb-4 text-light-text dark:text-dark-text">Code Blocks</h2>
            <div className="space-y-2 font-mono text-white text-sm">
              {codeBlocks.map(block => (
                <div key={block.id} className={`${block.color} p-2 rounded-md shadow-sm`} style={{ marginLeft: `${block.indent * 2}rem` }}>
                  {block.text}
                </div>
              ))}
            </div>
             <button
              onClick={handleRun}
              disabled={isRunning}
              className="mt-6 w-full flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-white shadow-sm hover:bg-primary-hover disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              <FaPlay />
              {isRunning ? 'Running...' : 'Run Code'}
            </button>
          </div>

          {/* Preview Area */}
          <div className="bg-white dark:bg-dark-card p-6 rounded-lg shadow-lg aspect-square">
             <h2 className="text-xl font-bold mb-4 text-light-text dark:text-dark-text">Live Preview</h2>
             <div className="relative w-full h-5/6 bg-gray-100 dark:bg-gray-800 rounded-md overflow-hidden">
                <AnimatePresence>
                  {isRunning && (
                    <motion.div
                      key={key}
                      className="absolute w-12 h-12 top-1/2 left-1/2 -mt-6 -ml-6"
                      style={{ transformOrigin: "center center" }}
                    >
                        <motion.div
                            className="w-12 h-12 bg-primary rounded-lg"
                            variants={spriteVariants}
                            initial="initial"
                            animate="animate"
                        />
                    </motion.div>
                  )}
                </AnimatePresence>
                {!isRunning && (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                        Click "Run Code" to see the animation
                    </div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
