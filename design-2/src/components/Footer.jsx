import { FaGithub, FaTwitter, FaDragon } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const footerLinks = {
  Game: [
    { name: 'Features', href: '/features' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Playground', href: '/demo' },
  ],
  Company: [
    { name: 'About Us', href: '#' },
    { name: 'Contact HQ', href: '/contact' },
  ],
  Resources: [
    { name: 'FAQ', href: '/faq' },
    { name: 'Help Center', href: '#' },
  ],
};

const socialLinks = [
  { name: 'GitHub', href: '#', icon: FaGithub },
  { name: 'Twitter', href: '#', icon: FaTwitter },
];

export default function Footer() {
  return (
    <footer className="bg-light-card dark:bg-dark-card border-t-4 border-primary">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
             <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
                <FaDragon />
                Code Asthram
            </Link>
            <p className="mt-4 text-gray-600 dark:text-gray-300 text-base">
              Your coding adventure starts here!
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
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text tracking-wider uppercase">Game</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.Game.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-base font-medium text-gray-600 dark:text-gray-300 hover:text-primary">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text tracking-wider uppercase">Company</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.Company.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-base font-medium text-gray-600 dark:text-gray-300 hover:text-primary">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold text-light-text dark:text-dark-text tracking-wider uppercase">Resources</h3>
            <ul className="mt-4 space-y-2">
              {footerLinks.Resources.map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="text-base font-medium text-gray-600 dark:text-gray-300 hover:text-primary">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t-2 border-light-border dark:border-dark-border pt-8">
          <p className="text-base text-gray-500 dark:text-gray-400 text-center">&copy; {new Date().getFullYear()} Code Asthram. All rights reserved. Let's build something awesome!</p>
        </div>
      </div>
    </footer>
  );
}
