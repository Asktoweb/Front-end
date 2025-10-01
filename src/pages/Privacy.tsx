import React from 'react';
import { motion } from 'framer-motion';

const Privacy = () => (
  <div className="pt-16 bg-[#F7F6F3] min-h-screen">
    <section className="py-20 bg-gradient-to-br from-[#F2F2F2] to-[#EAE4D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl lg:text-7xl font-black leading-tight text-center">
          Privacy{' '}
          <motion.span
            initial={{ backgroundColor: '#000' }}
            animate={{ backgroundColor: ['#000', '#222', '#000'] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatType: 'loop' }}
            className="inline-block px-3 py-1 rounded mb-2 text-white"
            style={{ backgroundColor: '#000' }}
          >
            Policy
          </motion.span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-md text-gray-700 max-w-3xl mx-auto text-center"
        >
          Learn how we collect, use, and protect your personal information when you use our platform.
        </motion.p>
      </div>
    </section>
    <section className="max-w-3xl mx-auto px-4 py-12 bg-white rounded-2xl shadow-lg mt-8 mb-16 w-full">
      <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
      <p className="mb-4">We value your privacy and are committed to protecting your personal data. This policy explains what information we collect, how we use it, and your rights regarding your data. Our practices are designed to comply with global privacy regulations and to give you control over your information.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">Information We Collect</h3>
      <ul className="list-disc ml-6 mb-4 text-gray-700">
        <li>Personal identification information (name, email address, phone number, etc.)</li>
        <li>Business information (company name, job title, etc.)</li>
        <li>Usage data (pages visited, actions taken, device/browser info, IP address)</li>
        <li>Cookies and tracking technologies (see our Cookie Policy for details)</li>
        <li>Communications (support requests, feedback, chat messages)</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">How We Use Your Information</h3>
      <ul className="list-disc ml-6 mb-4 text-gray-700">
        <li>To provide, operate, and maintain our services</li>
        <li>To personalize your experience and recommend features</li>
        <li>To communicate with you about your account, updates, and support</li>
        <li>To analyze usage and improve our platform</li>
        <li>To detect, prevent, and address technical issues or fraud</li>
        <li>To comply with legal obligations and enforce our terms</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">How We Share Your Information</h3>
      <ul className="list-disc ml-6 mb-4 text-gray-700">
        <li>With trusted service providers who help us operate our business (e.g., hosting, analytics, email delivery)</li>
        <li>With your consent, or as required by law</li>
        <li>In connection with a business transfer (e.g., merger, acquisition)</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">Data Security</h3>
      <p className="mb-4">We use industry-standard security measures to protect your data, including encryption, access controls, and regular audits. However, no method of transmission over the Internet is 100% secure.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">Your Rights</h3>
      <ul className="list-disc ml-6 mb-4 text-gray-700">
        <li>Access, update, or delete your personal data at any time</li>
        <li>Opt out of marketing communications</li>
        <li>Request data portability</li>
        <li>Withdraw consent for non-essential cookies</li>
        <li>File a complaint with a data protection authority</li>
      </ul>

      <h3 className="text-xl font-semibold mt-6 mb-2">International Data Transfers</h3>
      <p className="mb-4">Your information may be transferred to and processed in countries outside your own. We ensure appropriate safeguards are in place to protect your data.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">Children's Privacy</h3>
      <p className="mb-4">Our services are not directed to children under 16. We do not knowingly collect personal information from children.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">Changes to This Policy</h3>
      <p className="mb-4">We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated date.</p>

      <h3 className="text-xl font-semibold mt-6 mb-2">Contact Us</h3>
      <div className="space-y-2 text-gray-700 text-sm">
        <div><span className="font-semibold">Address:</span> 974 S Hobart Blvd, Los Angeles, CA 90006, United States</div>
        <div><span className="font-semibold">Postal code:</span> 90006</div>
        <div><span className="font-semibold">Phone number:</span> <a href="tel:+19074856111" className="text-[#B6B09F] underline">+1 907-485-6111</a></div>
        <div><span className="font-semibold">Email:</span> <a href="mailto:support@asktoweb.com" className="text-[#B6B09F] underline">support@asktoweb.com</a></div>
      </div>
    </section>
  </div>
);

export default Privacy;
