import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  X, 
  Star,
  Zap,
  Shield,
  Users,
  BarChart3,
  Headphones,
  ArrowRight,
  Crown
} from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import { Link } from 'react-router-dom';
import HealthMeter from '../components/HealthMeter';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState('professional');

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      subtitle: 'Perfect for small businesses',
      monthlyPrice: 49,
      annualPrice: 39,
      yearlyDiscount: '20%',
      description: 'Essential UX monitoring for growing websites',
      features: [
        'Up to 10,000 page views/month',
        'Basic UX health monitoring',
        'Email support',
        'Standard dashboard',
        '5 conversion goals',
        'Basic analytics',
        'Mobile optimization alerts'
      ],
      limitations: [
        'No AI recommendations',
        'No custom integrations',
        'No priority support'
      ],
      badge: null,
      color: 'border-gray-300 hover:border-[#B6B09F]',
      buttonVariant: 'secondary' as const
    },
    {
      id: 'professional',
      name: 'Professional',
      subtitle: 'Most popular for growing businesses',
      monthlyPrice: 149,
      annualPrice: 119,
      yearlyDiscount: '20%',
      description: 'Advanced AI-powered insights and optimization',
      features: [
        'Up to 100,000 page views/month',
        'Full UX health monitoring',
        'AI-powered recommendations',
        'Priority email + chat support',
        'Advanced dashboard',
        'Unlimited conversion goals',
        'A/B testing integration',
        'Custom alerts & notifications',
        'API access',
        'Team collaboration (up to 5 users)',
        '24/7 phone + priority support',
        
      ],
      limitations: [],
      badge: 'Most Popular',
      color: 'border-[#B6B09F] shadow-lg ring-2 ring-[#B6B09F]/20',
      buttonVariant: 'primary' as const
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      subtitle: 'For large-scale operations',
      monthlyPrice: 499,
      annualPrice: 399,
      yearlyDiscount: '20%',
      description: 'Complete UX optimization suite with white-glove service',
      features: [
        'Unlimited page views',
        'Full UX health monitoring',
        'Advanced AI recommendations',
        '24/7 phone + priority support',
        'Custom dashboard & branding',
        'Custom integrations',
        'Dedicated account manager',
        'SLA guarantee (99.9% uptime)',
        'Advanced security & compliance',
        'Unlimited team members'
      ],
      limitations: [],
      badge: 'Enterprise',
      color: 'border-black hover:border-[#B6B09F] bg-gradient-to-br from-gray-50 to-[#EAE4D5]/20',
      buttonVariant: 'primary' as const
    }
  ];

  const features = [
    { name: 'Page Views per Month', starter: '10,000', professional: '100,000', enterprise: 'Unlimited' },
    { name: 'UX Health Score', starter: true, professional: true, enterprise: true },
    { name: 'Real-time Monitoring', starter: true, professional: true, enterprise: true },
    { name: 'AI Recommendations', starter: false, professional: true, enterprise: true },
    { name: 'A/B Testing Integration', starter: false, professional: true, enterprise: true },
    { name: 'API Access', starter: false, professional: true, enterprise: true },
    { name: 'Custom Integrations', starter: false, professional: false, enterprise: true },
    { name: 'Dedicated Support', starter: false, professional: false, enterprise: true },
    { name: 'SLA Guarantee', starter: false, professional: false, enterprise: true },
    { name: 'Team Members', starter: '1', professional: '5', enterprise: 'Unlimited' }
  ];

  const testimonials = [
    {
      name: 'Jennifer Walsh',
      position: 'VP Marketing, TechFlow',
      content: 'The Professional plan gave us exactly the insights we needed to boost conversions by 28% in just two months.',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      plan: 'Professional'
    },
    {
      name: 'Marcus Rodriguez',
      position: 'CTO, ScaleUp Inc',
      content: 'Enterprise support is phenomenal. Having a dedicated account manager made our integration seamless.',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
      plan: 'Enterprise'
    }
  ];

  const faqs = [
    {
      question: 'Can I change plans anytime?',
      answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any billing adjustments.'
    },
    {
      question: 'What happens if I exceed my page view limit?',
      answer: 'We\'ll notify you when you approach your limit. You can upgrade your plan or purchase additional page views at $0.001 per extra view.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee for all plans. If you\'re not satisfied, we\'ll refund your payment in full.'
    },
    {
      question: 'Is there a free trial?',
      answer: 'Yes! All plans come with a 14-day free trial. No credit card required to get started.'
    },
    {
      question: 'What kind of support do you provide?',
      answer: 'Starter: Email support with 24-48h response. Professional: Priority email + chat with same-day response. Enterprise: 24/7 phone support with dedicated account manager.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#F2F2F2] to-[#EAE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                      <h1 className="text-5xl lg:text-7xl font-black leading-tight text-center">
                        Simple, Transparent{' '}
                       <motion.span
                                  initial={{ backgroundColor: '#000' }}
                                  animate={{ backgroundColor: ['#000', '#222', '#000'] }}
                                  transition={{ duration: 2.5, repeat: Infinity, repeatType: 'loop' }}
                                  className="inline-block px-3 py-2 rounded mb-2 text-white"
                                  style={{ backgroundColor: '#000' }}
                                >
                                  Pricing
                                </motion.span>
                              </h1>
                              <motion.p
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-md text-gray-700 max-w-3xl mx-auto text-center"
                              >
                                Choose the perfect plan for your business. All plans include our core UX monitoring features with 14-day free trial.
                              </motion.p>
                              <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center justify-center space-x-4 mb-8 mt-5"
            >
              <span className={`font-medium ${!isAnnual ? 'text-black' : 'text-gray-500'}`}>Monthly</span>
              <button
                type="button"
                onClick={() => setIsAnnual((prev) => !prev)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#B6B09F] focus:ring-offset-2 ${isAnnual ? 'bg-[#B6B09F]' : 'bg-gray-300'}`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-all duration-300 ${isAnnual ? 'translate-x-6' : 'translate-x-1'}`}
                />
              </button>
              <div className="flex items-center space-x-2">
                <span className={`font-medium ${isAnnual ? 'text-black' : 'text-gray-500'}`}>Annual</span>
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">Save 20%</span>
              </div>
            </motion.div>
                            </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`relative bg-white rounded-2xl border-2 p-8 transition-all duration-300 ${plan.color}`}
                onMouseEnter={() => setSelectedPlan(plan.id)}
              >
                {/* Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className={`inline-flex items-center space-x-1 px-4 py-2 rounded-full text-sm font-semibold ${
                      plan.badge === 'Most Popular' 
                        ? 'bg-[#B6B09F] text-white' 
                        : 'bg-black text-white'
                    }`}>
                      {plan.badge === 'Enterprise' ? <Crown className="h-4 w-4" /> : <Star className="h-4 w-4" />}
                      <span>{plan.badge}</span>
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-black mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-6">{plan.subtitle}</p>
                  
                  <div className="mb-4">
                    <div className="flex items-end justify-center space-x-1">
                      <span className="text-5xl font-black text-black">
                        ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-gray-500 text-lg font-medium pb-1">/month</span>
                    </div>
                    
                    {isAnnual && (
                      <div className="flex items-center justify-center space-x-2 mt-2">
                        <span className="text-sm text-gray-500 line-through">
                          ${plan.monthlyPrice}/month
                        </span>
                        <span className="text-sm font-semibold text-green-600">
                          Save {plan.yearlyDiscount}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                
                </div>

                {/* Features */}
                <div className="space-y-4">
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="font-semibold text-black mb-4">What's included:</h4>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: (index * 0.1) + (featureIndex * 0.05) }}
                          className="flex items-start space-x-3"
                        >
                          <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {plan.limitations.length > 0 && (
                    <div className="border-t border-gray-200 pt-4">
                      <h4 className="font-semibold text-gray-600 mb-3 text-sm">Not included:</h4>
                      <ul className="space-y-2">
                        {plan.limitations.map((limitation, limitIndex) => (
                          <li key={limitIndex} className="flex items-start space-x-3">
                            <X className="h-4 w-4 text-gray-400 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-500 text-sm">{limitation}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Move Button Below Features */}
                <Link to="/contact" className="block w-full mt-6">
                  <AnimatedButton
                    variant={plan.buttonVariant}
                    className="w-full"
                  >
                    {plan.id === 'enterprise' ? 'Contact Sales' : 'Start Free Trial'}
                  </AnimatedButton>
                </Link>

                {/* Hover Glow Effect */}
                <motion.div
                  className="absolute inset-0 bg-[#B6B09F] rounded-2xl opacity-0 -z-10"
                  whileHover={{ opacity: 0.05 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-20 bg-[#EAE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-black mb-4">
              Detailed Feature Comparison
            </h2>
            <p className="text-xl text-gray-600">
              See exactly what's included in each plan.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#EAE4D5]">
                    <th className="text-left p-6 font-semibold text-black">Features</th>
                    <th className="text-center p-6 font-semibold text-black">Starter</th>
                    <th className="text-center p-6 font-semibold text-black">
                      <div className="flex items-center justify-center space-x-2">
                        <span>Professional</span>
                        <Star className="h-4 w-4 text-[#B6B09F]" />
                      </div>
                    </th>
                    <th className="text-center p-6 font-semibold text-black">
                      <div className="flex items-center justify-center space-x-2">
                        <span>Enterprise</span>
                        <Crown className="h-4 w-4 text-black" />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                        index % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'
                      }`}
                    >
                      <td className="p-6 font-medium text-gray-900">{feature.name}</td>
                      <td className="p-6 text-center">
                        {typeof feature.starter === 'boolean' ? (
                          feature.starter ? (
                            <Check className="h-5 w-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-700">{feature.starter}</span>
                        )}
                      </td>
                      <td className="p-6 text-center">
                        {typeof feature.professional === 'boolean' ? (
                          feature.professional ? (
                            <Check className="h-5 w-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-700">{feature.professional}</span>
                        )}
                      </td>
                      <td className="p-6 text-center">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? (
                            <Check className="h-5 w-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-gray-700">{feature.enterprise}</span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>


       {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-black to-[#B6B09F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-black text-white">
              Ready to Experience These Features?
            </h2>
            <p className="text-md text-white/90 max-w-2xl mx-auto">
              Start your free trial today and see how our features can transform your user experience optimization.
            </p>
            
            <Link to="/contact">
              <AnimatedButton 
                variant="secondary" 
                size="lg"
                className="bg-white text-black hover:bg-black mt-5"
              >
                Start Free Trial Today
              </AnimatedButton>
            </Link>

            <p className="text-sm text-white/70">
              No setup fees • 14-day free trial • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;