import { NavLink } from 'react-router-dom';
import { Disclosure } from '@headlessui/react';
import { HiOutlineSun, HiOutlineMoon, HiX, HiMenu } from 'react-icons/hi';
import { FaDragon } from 'react-icons/fa';

const navigation = [
  { name: 'Features', href: '/features' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Playground', href: '/demo' },
  { name: 'FAQ', href: '/faq' },
];

function classNames(...classes) {
  return classes.filter(Boolean).join(' ');
}

export default function Header({ theme, toggleTheme, openModal }) {
  return (
    <Disclosure as="nav" className="sticky top-0 z-50 bg-light-card dark:bg-dark-card shadow-lg">
      {({ open }) => (
        <>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="flex items-center">
                <NavLink to="/" className="flex-shrink-0 flex items-center gap-2 text-2xl font-bold text-primary">
                  <FaDragon />
                  Code Asthram
                </NavLink>
                <div className="hidden md:block">
                  <div className="ml-10 flex items-baseline space-x-2">
                    {navigation.map((item) => (
                      <NavLink
                        key={item.name}
                        to={item.href}
                        className={({ isActive }) =>
                          classNames(
                            isActive
                              ? 'bg-primary text-white'
                              : 'text-light-text dark:text-dark-text hover:bg-primary/10',
                            'px-4 py-2 rounded-full text-sm font-bold'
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
                  className="p-2 rounded-full text-secondary hover:bg-secondary/20"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? <HiOutlineSun className="h-7 w-7" /> : <HiOutlineMoon className="h-7 w-7" />}
                </button>
                <button
                  onClick={openModal}
                  className="bg-accent text-white px-6 py-2 rounded-full text-sm font-bold hover:opacity-90 shadow-md"
                >
                  Sign Up
                </button>
              </div>
              <div className="-mr-2 flex md:hidden">
                <Disclosure.Button className="bg-gray-100 dark:bg-gray-800 inline-flex items-center justify-center p-2 rounded-2xl text-gray-500 dark:text-gray-300 hover:bg-primary hover:text-white">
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

          <Disclosure.Panel className="md:hidden bg-light-card dark:bg-dark-card border-t-2 border-light-border dark:border-dark-border">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navigation.map((item) => (
                <Disclosure.Button
                  key={item.name}
                  as={NavLink}
                  to={item.href}
                  className={({ isActive }) =>
                    classNames(
                      isActive ? 'bg-primary text-white' : 'text-light-text dark:text-dark-text hover:bg-primary/10',
                      'block px-3 py-2 rounded-full text-base font-bold'
                    )
                  }
                >
                  {item.name}
                </Disclosure.Button>
              ))}
            </div>
            <div className="pt-4 pb-3 border-t border-light-border dark:border-dark-border">
                <div className="flex items-center justify-center px-5">
                    <button
                      onClick={toggleTheme}
                      className="p-2 rounded-full text-secondary hover:bg-secondary/20"
                      aria-label="Toggle theme"
                    >
                      {theme === 'dark' ? <HiOutlineSun className="h-7 w-7" /> : <HiOutlineMoon className="h-7 w-7" />}
                    </button>
                    <button
                      onClick={openModal}
                      className="ml-auto bg-accent text-white px-6 py-2 rounded-full text-sm font-bold hover:opacity-90 shadow-md"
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
