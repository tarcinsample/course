import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

export default function SignupModal({ isOpen, onClose }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simplified validation for this design
    if (!email || !password) {
        toast.error("Please fill in all fields!");
        return;
    }

    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1500)),
      {
        loading: 'Joining the adventure...',
        success: () => {
            onClose();
            return <b>Welcome to the club!</b>;
        },
        error: <b>Something went wrong!</b>,
      }
    );
  };

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-4xl bg-light-card dark:bg-dark-card p-8 text-left align-middle shadow-2xl transition-all border-4 border-accent">
                <Dialog.Title
                  as="h3"
                  className="text-3xl font-bold leading-6 text-light-text dark:text-dark-text text-center"
                >
                  Join the Adventure!
                </Dialog.Title>

                <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-lg font-bold text-gray-700 dark:text-gray-300 mb-2">Your Email</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full rounded-full border-2 border-light-border dark:border-dark-border bg-white dark:bg-gray-800 px-4 py-3 focus:border-primary focus:ring-primary" />
                  </div>
                  <div>
                    <label htmlFor="password" className="block text-lg font-bold text-gray-700 dark:text-gray-300 mb-2">Create a Password</label>
                    <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 block w-full rounded-full border-2 border-light-border dark:border-dark-border bg-white dark:bg-gray-800 px-4 py-3 focus:border-primary focus:ring-primary" />
                  </div>

                  <div className="mt-8 text-center">
                     <motion.button
                      type="submit"
                      className="inline-flex justify-center rounded-full border border-transparent bg-primary px-8 py-3 text-xl font-bold text-white hover:bg-primary-hover focus:outline-none shadow-lg"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      Let's Go!
                    </motion.button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}
