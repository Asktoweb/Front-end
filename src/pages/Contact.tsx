import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  MessageSquare,
  Users,
  Headphones,
  Globe
} from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import HealthMeter from '../components/HealthMeter';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    subject: 'general'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setError('');
    setSuccess(false);
    try {
      const res = await fetch('https://formspree.io/f/xovkdnqq', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          subject: formData.subject,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setSuccess(true);
        setFormData({ name: '', email: '', company: '', message: '', subject: 'general' });
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
    setIsSubmitted(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      details: 'support@asktoweb.com',
      description: 'Send us an email anytime'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: '+1 907 485 6111',
      description: 'Mon-Fri from 8am to 6pm EST'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ' 974 S Hobart Blvd, Los Angeles, CA 90006, United States',
      description: 'CA 90006, United States'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon-Fri: 8am-6pm EST',
      description: 'Weekend support available'
    }
  ];

  const faqs = [
    {
      question: 'How quickly can I get started?',
      answer: 'You can start monitoring your UX health in under 5 minutes. Simply add our tracking code to your website and begin receiving insights immediately.'
    },
    {
      question: 'Do you offer custom enterprise solutions?',
      answer: 'Yes! We provide tailored solutions for enterprise clients including custom integrations, dedicated support, and specialized reporting features.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'We offer comprehensive support including email, chat, and phone support depending on your plan. Enterprise clients get dedicated account managers.'
    },
    {
      question: 'Can I integrate with my existing tools?',
      answer: 'Absolutely! We integrate with popular tools like Google Analytics, HubSpot, Salesforce, and many others. Custom integrations are available for enterprise clients.'
    }
  ];

  const supportOptions = [
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Get instant help from our support team',
      availability: 'Available 24/7'
    },
    {
      icon: Headphones,
      title: 'Phone Support',
      description: 'Speak directly with our experts',
      availability: 'Mon-Fri, 8am-6pm EST'
    },
    {
      icon: Users,
      title: 'Community Forum',
      description: 'Connect with other users and experts',
      availability: 'Always active'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#F2F2F2] to-[#EAE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl lg:text-7xl font-black leading-tight text-center">
            Get in{' '}
            <motion.span
              initial={{ backgroundColor: '#000' }}
              animate={{ backgroundColor: ['#000', '#222', '#000'] }}
              transition={{ duration: 2.5, repeat: Infinity, repeatType: 'loop' }}
              className="inline-block px-3 py-1 rounded mb-2 text-white"
              style={{ backgroundColor: '#000' }}
            >
              Touch
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-md text-gray-700 max-w-3xl mx-auto text-center"
          >
            Ready to transform your user experience? Our team is here to help you get started with AI-powered UX monitoring.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-black mb-4">Send us a Message</h2>
                <p className="text-gray-600">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B6B09F] focus:border-transparent transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B6B09F] focus:border-transparent transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B6B09F] focus:border-transparent transition-colors"
                    placeholder="Your company name"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B6B09F] focus:border-transparent transition-colors"
                  >
                    <option value="general">General Inquiry</option>
                    <option value="sales">Sales Question</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="demo">Request Demo</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#B6B09F] focus:border-transparent transition-colors resize-none"
                    placeholder="Tell us about your project and how we can help..."
                  />
                </div>

                {success ? (
                  <div className="flex items-center justify-center bg-green-100 text-green-700 rounded-lg py-4 px-2 font-semibold text-lg">
                    <CheckCircle className="mr-2 h-6 w-6" />
                    Thank you! Your message has been sent.
                  </div>
                ) : (
                  <AnimatedButton
                    variant="primary"
                    size="lg"
                    className="w-full"
                    disabled={isSubmitted}
                  >
                    {isSubmitted ? (
                      <>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                      </>
                    )}
                  </AnimatedButton>
                )}
                {error && (
                  <div className="text-red-600 text-center font-medium mt-2">{error}</div>
                )}
              </form>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-black mb-4">Contact Information</h2>
                <p className="text-gray-600">
                  Reach out to us through any of these channels. We're here to help!
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="flex items-start space-x-4 p-4 bg-[#EAE4D5] rounded-xl hover:shadow-lg transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-[#B6B09F] rounded-lg flex items-center justify-center flex-shrink-0">
                      <info.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-black mb-1">{info.title}</h3>
                      <p className="text-[#969290] font-medium mb-1">{info.details}</p>
                      <p className="text-sm text-gray-600">{info.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gradient-to-r from-black to-[#B6B09F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-black text-white mb-4">Visit Our Office</h2>
            <p className="text-xl text-white/90">
              Located in the heart of San Francisco's tech district.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Interactive Google Map */}
            <div className="h-96 w-full">
              <iframe
                title="Our Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.647147219018!2d-118.3051703!3d34.0529213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b880ab47900d%3A0x90ab532b53ccca70!2s974%20S%20Hobart%20Blvd%2C%20Los%20Angeles%2C%20CA%2090006%2C%20USA!5e0!3m2!1sen!2slk!4v1759209142090!5m2!1sen!2slk"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-2xl"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter & Social Section */}
      {/* <section className="py-20 bg-[#EAE4D5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-black text-black mb-4">Stay Connected</h2>
              <p className="text-xl text-gray-600">
                Get the latest UX insights and platform updates delivered to your inbox.
              </p>
            </div>

            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#B6B09F] focus:border-transparent"
                />
                <AnimatedButton variant="primary">
                  Subscribe
                </AnimatedButton>
              </div>
              <p className="text-sm text-gray-600 mt-3">
                Join 10,000+ professionals getting weekly UX insights.
              </p>
            </div>

            <div className="flex justify-center space-x-6">
              {[
                { icon: Globe, label: 'Website' },
                { icon: Mail, label: 'Email' },
                { icon: MessageSquare, label: 'Chat' },
                { icon: Phone, label: 'Phone' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#B6B09F] hover:text-black hover:shadow-lg transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section> */}

      {/* CTA Section */}
      {/* <section className="py-20 bg-gradient-to-r from-black to-[#B6B09F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-black text-white">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Don't wait to start optimizing your user experience. Begin your free trial today and see results within 24 hours.
            </p>
            
            <AnimatedButton 
              variant="secondary" 
              size="lg"
              className="bg-white text-black hover:bg-white/90"
            >
              Start Your Free Trial
            </AnimatedButton>

            <p className="text-sm text-white/70">
              No credit card required • 14-day free trial • Setup in 5 minutes
            </p>
          </motion.div>
        </div>
      </section> */}
    </div>
  );
};

export default Contact;