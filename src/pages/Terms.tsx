import React from 'react';
import { motion } from 'framer-motion';

const Terms = () => (
  <div className="pt-16 bg-[#F7F6F3] min-h-screen">
    <section className="py-20 bg-gradient-to-br from-[#F2F2F2] to-[#EAE4D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl lg:text-7xl font-black leading-tight text-center">
          Terms{' '}
          <motion.span
            initial={{ backgroundColor: '#000' }}
            animate={{ backgroundColor: ['#000', '#222', '#000'] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatType: 'loop' }}
            className="inline-block px-3 py-1 rounded mb-2 text-white"
            style={{ backgroundColor: '#000' }}
          >
            & Conditions
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-md text-gray-700 max-w-3xl mx-auto text-center"
        >
          Please read our terms and conditions before using our platform. Your use of our services means you agree to these terms.
        </motion.p>
      </div>
    </section>
    <section className="max-w-3xl mx-auto px-4 py-12 bg-white rounded-2xl shadow-lg mt-8 mb-16 w-full">
      <h2 className="text-2xl font-bold mb-4">Terms & Conditions</h2>
      <h3 className="text-xl font-semibold mt-6 mb-2">1. Acceptance of Terms</h3>
      <p className="mb-4">By accessing or using our platform, you agree to be bound by these terms and all applicable laws and regulations. If you do not agree, please do not use our services.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">2. Use of Service</h3>
      <ul className="list-disc ml-6 mb-4 text-gray-700">
        <li>You must be at least 18 years old to use our services.</li>
        <li>You agree not to misuse the platform or attempt to access it using a method other than the interface provided.</li>
        <li>Do not use our services for any unlawful or prohibited purpose.</li>
        <li>We may suspend or terminate your access if you violate these terms.</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">3. User Accounts</h3>
      <ul className="list-disc ml-6 mb-4 text-gray-700">
        <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
        <li>You agree to notify us immediately of any unauthorized use of your account.</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">4. Intellectual Property</h3>
      <ul className="list-disc ml-6 mb-4 text-gray-700">
        <li>All content, trademarks, and data on this site are the property of AskToWeb or its licensors.</li>
        <li>You may not copy, reproduce, or distribute any content without written permission.</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">5. Limitation of Liability</h3>
      <p className="mb-4">We are not liable for any direct, indirect, incidental, or consequential damages arising from your use of the platform. Use at your own risk.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">6. Privacy</h3>
      <p className="mb-4">Your use of our services is also governed by our <a href="/privacy" className="text-[#B6B09F] underline">Privacy Policy</a>. Please review it to understand how we collect and use your information.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">7. Changes to Terms</h3>
      <p className="mb-4">We may update these terms at any time. Continued use of the platform means you accept the new terms. We will notify you of significant changes by updating this page.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">8. Governing Law</h3>
      <p className="mb-4">These terms are governed by the laws of the State of California, United States, without regard to its conflict of law principles.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">9. Contact</h3>
      <div className="space-y-2 text-gray-700 text-sm">
        <div><span className="font-semibold">Address:</span> 974 S Hobart Blvd, Los Angeles, CA 90006, United States</div>
        <div><span className="font-semibold">Postal code:</span> 90006</div>
        <div><span className="font-semibold">Phone number:</span> <a href="tel:+19074856111" className="text-[#B6B09F] underline">+1 907-485-6111</a></div>
        <div><span className="font-semibold">Email:</span> <a href="mailto:support@asktoweb.com" className="text-[#B6B09F] underline">support@asktoweb.com</a></div>
      </div>
    </section>
  </div>
);

export default Terms;
