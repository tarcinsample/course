import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import toast from 'react-hot-toast';

export default function SignupModal({ isOpen, onClose }) {

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1500)),
      {
        loading: 'Authenticating...',
        success: <b>Access Granted. Welcome.</b>,
        error: <b>Authentication Failed.</b>,
      }
    ).then(onClose);
  };

  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50 font-sans" onClose={onClose}>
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
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-glass-dark backdrop-blur-xl border border-white/10 p-8 text-left align-middle shadow-2xl transition-all">
                <Dialog.Title
                  as="h3"
                  className="font-display text-3xl font-bold leading-6 text-dark-text text-center uppercase tracking-widest"
                >
                  Create Account
                </Dialog.Title>

                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="space-y-1">
                    <label htmlFor="email-modal" className="font-display text-sm font-bold uppercase tracking-wider text-gray-400">Email</label>
                    <input type="email" id="email-modal" className="w-full bg-white/5 border border-white/10 rounded-md py-2 px-4 text-dark-text focus:outline-none focus:ring-2 focus:ring-primary" required />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="password-modal" className="font-display text-sm font-bold uppercase tracking-wider text-gray-400">Password</label>
                    <input type="password" id="password-modal" className="w-full bg-white/5 border border-white/10 rounded-md py-2 px-4 text-dark-text focus:outline-none focus:ring-2 focus:ring-primary" required />
                  </div>

                  <div className="mt-8 text-center">
                    <button
                      type="submit"
                      className="font-display bg-primary text-dark-bg px-8 py-3 rounded-md text-sm font-bold uppercase tracking-widest hover:bg-primary-hover transition-all duration-300 hover:shadow-glow-primary"
                    >
                      Join Now
                    </button>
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
