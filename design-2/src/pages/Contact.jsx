import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaPaperPlane } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1500)),
      {
        loading: 'Sending your message...',
        success: () => {
          setFormData({ name: '', email: '', subject: '', message: '' });
          setIsSubmitting(false);
          return <b>Message sent! We'll get back to you!</b>;
        },
        error: () => {
          setIsSubmitting(false);
          return <b>Oops! Something went wrong.</b>;
        },
      }
    );
  };

  return (
    <div className="py-24 sm:py-32 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-light-text dark:text-dark-text sm:text-6xl">
            Contact Mission Control
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-700 dark:text-gray-200">
            Got a question or a brilliant idea? Send a message to our headquarters!
          </p>
        </div>

        <div className="mt-20 max-w-4xl mx-auto">
          <div className="bg-light-card dark:bg-dark-card p-8 rounded-4xl shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-lg font-bold text-light-text dark:text-dark-text mb-2">Your Name</label>
                  <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="mt-1 block w-full rounded-full border-2 border-light-border dark:border-dark-border bg-white dark:bg-gray-800 px-4 py-3 focus:border-primary focus:ring-primary" required />
                </div>
                <div>
                  <label htmlFor="email" className="block text-lg font-bold text-light-text dark:text-dark-text mb-2">Your Email</label>
                  <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="mt-1 block w-full rounded-full border-2 border-light-border dark:border-dark-border bg-white dark:bg-gray-800 px-4 py-3 focus:border-primary focus:ring-primary" required />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-lg font-bold text-light-text dark:text-dark-text mb-2">Subject</label>
                <input type="text" name="subject" id="subject" value={formData.subject} onChange={handleChange} className="mt-1 block w-full rounded-full border-2 border-light-border dark:border-dark-border bg-white dark:bg-gray-800 px-4 py-3 focus:border-primary focus:ring-primary" required />
              </div>
              <div>
                <label htmlFor="message" className="block text-lg font-bold text-light-text dark:text-dark-text mb-2">Your Message</label>
                <textarea name="message" id="message" rows="5" value={formData.message} onChange={handleChange} className="mt-1 block w-full rounded-3xl border-2 border-light-border dark:border-dark-border bg-white dark:bg-gray-800 px-4 py-3 focus:border-primary focus:ring-primary" required></textarea>
              </div>
              <div className="text-center">
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center rounded-full border border-transparent bg-accent px-10 py-4 text-xl font-bold text-white shadow-lg disabled:bg-gray-400"
                  whileHover={{ scale: 1.1, rotate: 2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaPaperPlane className="mr-3" />
                  {isSubmitting ? 'Sending...' : 'Launch Message!'}
                </motion.button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
