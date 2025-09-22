import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const socialLinks = [
  { name: 'GitHub', href: '#', icon: FaGithub },
  { name: 'Twitter', href: '#', icon: FaTwitter },
  { name: 'LinkedIn', href: '#', icon: FaLinkedin },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-dark-bg border-t border-white/10">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center space-x-6">
          {socialLinks.map((item) => (
            <a key={item.name} href={item.href} className="text-gray-400 hover:text-primary transition-all duration-300 hover:drop-shadow-[0_0_5px_rgba(0,246,255,0.8)]">
              <span className="sr-only">{item.name}</span>
              <item.icon className="h-6 w-6" aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="mt-8 text-center text-base text-gray-400 font-display uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Code Asthram. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
