import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const footerLinks = {
  Solutions: [
    { name: 'For Teachers', href: '#' },
    { name: 'For Schools', href: '#' },
    { name: 'For Districts', href: '#' },
  ],
  Company: [
    { name: 'About Us', href: '#' },
    { name: 'Privacy & Security', href: '#' },
    { name: 'Contact Sales', href: '/contact' },
  ],
  Resources: [
    { name: 'Curriculum Overview', href: '/features' },
    { name: 'Help Center', href: '#' },
    { name: 'FAQ', href: '/faq' },
  ],
};

const socialLinks = [
  { name: 'Twitter', href: '#', icon: FaTwitter },
  { name: 'LinkedIn', href: '#', icon: FaLinkedin },
];

export default function Footer() {
  return (
    <footer className="bg-light-card dark:bg-dark-card border-t border-light-border dark:border-dark-border">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
                <h2 className="text-2xl font-bold text-primary">Code Asthram</h2>
                 <p className="mt-4 text-gray-500 dark:text-gray-400 text-base">
                    The complete computer science solution for K-12.
                </p>
                <div className="flex space-x-6 mt-6">
                  {socialLinks.map((item) => (
                    <a key={item.name} href={item.href} className="text-gray-400 hover:text-primary">
                      <span className="sr-only">{item.name}</span>
                      <item.icon className="h-6 w-6" aria-hidden="true" />
                    </a>
                  ))}
                </div>
            </div>
           <div>
                <h3 className="text-sm font-semibold text-gray-500 tracking-wider uppercase">Solutions</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks.Solutions.map((item) => (
                    <li key={item.name}>
                      <a href={item.href} className="text-base text-gray-500 dark:text-gray-400 hover:text-primary">
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            <div>
                <h3 className="text-sm font-semibold text-gray-500 tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks.Company.map((item) => (
                    <li key={item.name}>
                      <Link to={item.href} className="text-base text-gray-500 dark:text-gray-400 hover:text-primary">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            <div>
                <h3 className="text-sm font-semibold text-gray-500 tracking-wider uppercase">Resources</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks.Resources.map((item) => (
                    <li key={item.name}>
                      <Link to={item.href} className="text-base text-gray-500 dark:text-gray-400 hover:text-primary">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
        </div>
        <div className="mt-12 border-t border-light-border dark:border-dark-border pt-8">
          <p className="text-base text-gray-400 xl:text-center">&copy; {new Date().getFullYear()} Code Asthram, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
