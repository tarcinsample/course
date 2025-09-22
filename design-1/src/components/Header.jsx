import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiOutlineSun, HiOutlineMoon, HiX, HiMenu } from 'react-icons/hi';
import { Disclosure } from '@headlessui/react';

const navigation = [
  { name: 'Features', href: '/features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Demo', href: '/demo' },
  { name: 'FAQ', href: '/faq' },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Header({ theme, toggleTheme, openModal }) {
  const [isSticky, setIsSticky] = useState(false);

  // A simple effect to add a shadow when the header is sticky
  // In a real app, you might use IntersectionObserver for performance
  if (typeof window !== 'undefined') {
    window.onscroll = () => {
      setIsSticky(window.pageYOffset > 10);
    };
  }

  return (
    <Disclosure as="nav" className={`sticky top-0 z-50 transition-all duration-300 ${isSticky ? 'shadow-md bg-white/80 dark:bg-dark-bg/80 backdrop-blur-lg' : 'bg-transparent'}`}>
      {({ open }) => (
        <>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="flex items-center">
                <NavLink to="/" className="flex-shrink-0 text-2xl font-bold text-light-text dark:text-dark-text">
                  Code Asthram
                </NavLink>
                <div className="hidden md:block">
                  <div className="ml-10 flex items-baseline space-x-4">
                    {navigation.map((item) => (
                      <NavLink
                        key={item.name}
                        to={item.href}
                        className={({ isActive }) =>
                          classNames(
                            isActive
                              ? 'text-primary'
                              : 'text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-primary',
                            'px-3 py-2 rounded-md text-sm font-medium'
                          )
                        }
                      >
                        {item.name}
                      </NavLink>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hidden md:flex items-center space-x-4">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <HiOutlineSun className="h-6 w-6" /> : <HiOutlineMoon className="h-6 w-6" />}
                </button>
                <button
                  onClick={openModal}
                  className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-hover"
                >
                  Sign Up
                </button>
              </div>
              <div className="-mr-2 flex md:hidden">
                <Disclosure.Button className="bg-gray-100 dark:bg-gray-800 inline-flex items-center justify-center p-2 rounded-md text-gray-500 dark:text-gray-300 hover:text-white hover:bg-primary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                  <span className="sr-only">Open main menu</span>
                  {open ? (
                    <HiX className="block h-6 w-6" aria-hidden="true" />
                  ) : (
                    <HiMenu className="block h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button>
              </div>
            </div>
          </div>

          <Disclosure.Panel className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navigation.map((item) => (
                <Disclosure.Button
                  key={item.name}
                  as={NavLink}
                  to={item.href}
                  className={({ isActive }) =>
                    classNames(
                      isActive ? 'bg-primary text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-primary',
                      'block px-3 py-2 rounded-md text-base font-medium'
                    )
                  }
                >
                  {item.name}
                </Disclosure.Button>
              ))}
            </div>
            <div className="pt-4 pb-3 border-t border-light-border dark:border-dark-border">
                <div className="flex items-center px-5">
                    <button
                      onClick={toggleTheme}
                      className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                      aria-label="Toggle theme"
                    >
                      {theme === 'dark' ? <HiOutlineSun className="h-6 w-6" /> : <HiOutlineMoon className="h-6 w-6" />}
                    </button>
                    <button
                      onClick={openModal}
                      className="ml-auto bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary-hover"
                    >
                      Sign Up
                    </button>
                </div>
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
