import React from 'react';
import { motion } from 'framer-motion';

const NewsletterForm = () => {
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(() => {
    return typeof window !== 'undefined' && window.sessionStorage.getItem('newsletter_subscribed') === '1';
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      const res = await fetch('https://formspree.io/f/xblzoajy', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.ok) {
        setSubmitted(true);
        if (typeof window !== 'undefined') {
          window.sessionStorage.setItem('newsletter_subscribed', '1');
        }
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
    setIsSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="flex items-center justify-center bg-green-100 text-green-700 rounded-lg py-4 px-2 font-semibold text-base mt-2">
        Thank you for subscribing!
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 w-full">
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="flex-1 px-3 py-2 rounded-lg border border-[#B6B09F] focus:outline-none focus:ring-2 focus:ring-[#B6B09F] text-sm"
          disabled={isSubmitting}
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="px-4 py-2 bg-[#B6B09F] text-white rounded-lg hover:bg-black transition-colors text-sm"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Subscribing...' : 'Subscribe'}
        </motion.button>
      </div>
      {error && <div className="text-red-600 text-center font-medium mt-1">{error}</div>}
    </form>
  );
};

export default NewsletterForm;
