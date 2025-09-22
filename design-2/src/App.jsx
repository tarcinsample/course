import { useState, useEffect } from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';

// Pages
import Home from './pages/Home';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import Demo from './pages/Demo';
import Faq from './pages/Faq';
import Contact from './pages/Contact';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import SignupModal from './components/SignupModal';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const Layout = () => (
    <div className="flex flex-col min-h-screen bg-light-bg dark:bg-dark-bg">
      <Header theme={theme} toggleTheme={toggleTheme} openModal={openModal} />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <SignupModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="features" element={<Features />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="demo" element={<Demo />} />
        <Route path="faq" element={<Faq />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;
