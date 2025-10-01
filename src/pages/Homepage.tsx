import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Activity, 
  BarChart3, 
  Shield, 
  Zap, 
  Users, 
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Star,
  Play
} from 'lucide-react';
import HealthMeter from '../components/HealthMeter';
import AnimatedButton from '../components/AnimatedButton';
import FeatureCard from '../components/FeatureCard';

const Homepage = () => {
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
    },
    {
      question: 'Is my data secure with AskToWeb?',
      answer: 'Absolutely. We use enterprise-grade encryption and follow industry best practices to ensure your data is always protected. Your privacy and security are our top priorities.'
    }
  ];
  const features = [
    {
      icon: Activity,
      title: "Real-time UX Monitoring",
      description: "Continuous monitoring of user interactions with instant alerts for UX issues."
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Deep insights into user behavior patterns and conversion optimization opportunities."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security with SOC 2 compliance and end-to-end encryption."
    },
    {
      icon: Zap,
      title: "AI-Powered Insights",
      description: "Machine learning algorithms that predict user behavior and optimize experiences."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "VP of Product, TechCorp",
      content: "AskToWeb helped us increase conversion rates by 34% in just 3 months. The insights are game-changing.",
      rating: 5,
      avatar: "/Sarah Johnson.png"
    },
    {
      name: "Michael Chen",
      position: "CTO, StartupXYZ",
      content: "The AI-powered recommendations saved our team hundreds of hours of manual analysis. Incredible platform.",
      rating: 5,
      avatar: "/4.png"
    },
    {
      name: "Emily Rodriguez",
      position: "UX Director, DesignLab",
      content: "Finally, a tool that gives us actionable UX insights in real-time. Our users love the improved experience.",
      rating: 5,
      avatar: "/Emily Rodriguez.png"
    },
    {
      name: "Roberd Williams",
      position: "Head of UX, FinEdge",
      content: "The dashboard is intuitive and the support team is fantastic. We saw a 20% drop in bounce rate within weeks!",
      rating: 5,
      avatar: "/5.png"
    },
    {
      name: "David Kim",
      position: "Product Manager, Appify",
      content: "Seamless integration and actionable insights. AskToWeb is now a core part of our product workflow.",
      rating: 5,
      avatar: "/David Kim.png"
    },
    {
      name: "Linda Muller",
      position: "CMO, MarketLeap",
      content: "We love the AI-powered suggestions. Our marketing team can now make data-driven decisions faster than ever.",
      rating: 5,
      avatar: "/8.png"
    }
  ];

  const stats = [
    { number: "500+", label: "Enterprise Clients" },
    { number: "99.9%", label: "Uptime SLA" },
    { number: "34%", label: "Avg. Conversion Lift" },
    { number: "24/7", label: "Expert Support" }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#F2F2F2] to-[#EAE4D5] overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-8 gap-4 h-full w-full">
            {[...Array(64)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 0.1, scale: 1 }}
                transition={{ delay: i * 0.05, duration: 1 }}
                className="bg-black rounded-full"
              />
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border mt-5"
              >
                <Activity className="h-4 w-4 text-[#B6B09F]" />
                <span className="text-sm font-medium">AI-Powered UX Analytics</span>
              </motion.div>
              <h1 className="text-4xl lg:text-7xl font-black leading-tight text-left">
                                      {' '}
                                     <motion.span
                                                initial={{ backgroundColor: '#000' }}
                                                animate={{ backgroundColor: ['#000', '#222', '#000'] }}
                                                transition={{ duration: 2.5, repeat: Infinity, repeatType: 'loop' }}
                                                className="inline-block px-3 py-1 rounded mb-2 text-white"
                                                style={{ backgroundColor: '#000' }}
                                              >
                                               Optimize User
                                              </motion.span>
                                               Experience with AI
                                            </h1>
              
              <p className="text-md text-gray-700 leading-relaxed max-w-xl">
                Get real-time insights into your user experience health. Our AI-powered platform helps enterprise businesses improve conversion rates and user satisfaction.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="w-full sm:w-auto">
                <AnimatedButton size="md" className="pulse-animation w-full">
                  Start Free Trial
                </AnimatedButton>
              </Link>

              <Link to="/demo" className="w-full sm:w-auto">
                <button
                  type="button"
                  className="px-6 py-3 rounded-md border border-[#B6B09F] text-gray-800 font-semibold transition-colors duration-300 hover:bg-[#B6B09F] hover:text-white flex items-center justify-center w-full"
                >
                  Watch Demo
                </button>
              </Link>
            </div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-[#B6B09F]">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Dashboard Preview */}
            <div className="relative bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-0 border-0 overflow-hidden font-exo mb-8 sm:mb-0">
              {/* Top Bar */}
              <div className="flex items-center justify-between px-6 pt-6 pb-2">
                <h3 className="text-2xl font-black text-[#2E2B22] tracking-tight drop-shadow-sm">UX Health Dashboard</h3>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-[#B6B09F] rounded-full shadow-inner"></div>
                  <div className="w-3 h-3 bg-[#EAE4D5] rounded-full shadow-inner"></div>
                  <div className="w-3 h-3 bg-[#F2F2F2] rounded-full shadow-inner"></div>
                </div>
              </div>
              {/* Dashboard Image */}
              <div className="relative w-full max-w-2xl mx-auto flex items-center justify-center px-6">
                <div className="w-full h-44 sm:h-56 md:h-72 bg-gradient-to-br from-[#EAE4D5] to-[#B6B09F]/30 rounded-2xl flex items-center justify-center border-2 border-[#B6B09F]/20 shadow-xl overflow-hidden">
                  <img
                    src={"/dashboard.png"}
                    alt="Dashboard Preview"
                    className="object-cover w-full h-full rounded-2xl shadow-md border border-[#B6B09F]/10"
                  />
                  {/* Glass highlight */}
                  <div className="absolute top-0 left-0 w-full h-1/3 bg-white/30 rounded-t-2xl blur-md pointer-events-none" />
                </div>
              </div>
              {/* Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-6 py-6 bg-[#F2F2F2]/60 rounded-b-3xl mt-4">
                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#B6B09F]/10 shadow-sm mb-5 sm:mb-0">
                  <CheckCircle className="h-6 w-6 text-[#B6B09F] mb-1" />
                  <span className="font-semibold text-[#2E2B22]">Page Load Speed</span>
                  <span className="font-black text-[#B6B09F] text-lg mt-1">Excellent</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#B6B09F]/10 shadow-sm mb-5 sm:mb-0">
                  <TrendingUp className="h-6 w-6 text-[#B6B09F] mb-1" />
                  <span className="font-semibold text-[#2E2B22]">Conversion Rate</span>
                  <span className="font-black text-[#aaa69a] text-lg mt-1">Good</span>
                </div>
                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-[#B6B09F]/10 shadow-sm mb-5 sm:mb-0">
                  <Users className="h-6 w-6 text-[#B6B09F] mb-1" />
                  <span className="font-semibold text-[#2E2B22]">User Engagement</span>
                  <span className="font-black text-[#2E2B22] text-lg mt-1">Excellent</span>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 w-16 h-16 bg-[#B6B09F] rounded-full flex items-center justify-center shadow-lg"
            >
              <Activity className="h-8 w-8 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border mx-auto mb-4"
            >
              <BarChart3 className="h-4 w-4 text-[#B6B09F]" />
              <span className="text-sm font-medium">Features</span>
            </motion.div>
            <h2 className="text-4xl lg:text-5xl font-black text-black mb-4">
              Powerful Features for Enterprise
            </h2>
            <p className="text-md text-gray-600 max-w-3xl mx-auto">
              Everything you need to monitor, analyze, and optimize your user experience at scale.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
                variant="default"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#EAE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border mx-auto mb-4"
                >
                  <Shield className="h-4 w-4 text-[#B6B09F]" />
                  <span className="text-sm font-medium">Why Us</span>
                </motion.div>
                <h2 className="text-4xl font-black text-black mb-4">
                  Why Enterprise Teams Choose AskToWeb
                </h2>
                <p className="text-xl text-gray-700">
                  Join hundreds of companies that trust our platform for their UX optimization needs.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "99.9% uptime SLA with enterprise support",
                  "AI-powered insights with predictive analytics",
                  "SOC 2 compliant with bank-level security",
                  "Real-time monitoring with instant alerts",
                  "Seamless integrations with your existing tools"
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="h-6 w-6 text-[#B6B09F] flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 flex min-h-[260px]">
                <div className="flex flex-1 items-center justify-center">
                  <div className="w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl h-48 sm:h-64 md:h-80 lg:h-96 bg-gray-200 rounded-3xl shadow-2xl border-2 flex items-center justify-center mx-auto transition-all duration-300">
                    <img
                      src={"/about us.png"}
                      alt="About Us"
                      className="object-cover w-full h-full rounded-3xl shadow-2xl border-2"
                      style={{ maxHeight: '100%', maxWidth: '100%' }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border mx-auto mb-4"
            >
              <Star className="h-4 w-4 text-[#B6B09F]" />
              <span className="text-sm font-medium">Testimonials</span>
            </motion.div>
            <h2 className="text-4xl font-black text-black mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-md text-gray-600">
              See what our clients say about their experience with AskToWeb.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-[#EAE4D5] p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex space-x-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-black">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.position}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border mx-auto mb-4"
            >
              <BarChart3 className="h-4 w-4 text-[#B6B09F]" />
              <span className="text-sm font-medium">Pricing</span>
            </motion.div>
            <h2 className="text-4xl font-black text-black mb-4">Simple, Transparent Pricing</h2>
            <p className="text-md text-gray-600 max-w-2xl mx-auto">Choose the plan that fits your business. No hidden fees, no surprises.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="bg-[#F2F2F2] rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-[#B6B09F]/10 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-2 text-black">Starter</h3>
              <div className="text-4xl font-black text-[#B6B09F] mb-2">$39<span className="text-lg font-medium text-gray-700">/mo</span></div>
              <p className="text-gray-700 mb-6">Small teams just getting started with user experience analytics and insights</p>
              <ul className="text-gray-700 space-y-2 mb-6 text-left">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> 10,000 page views/mo</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> Email support</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> Basic analytics dashboard</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> Standard integrations</li>
              </ul>
              <Link to="/contact" className="w-full">
                <AnimatedButton size="md" className="w-full">Start Free Trial</AnimatedButton>
              </Link>
            </div>
            {/* Professional Plan */}
            <div className="bg-white rounded-2xl shadow-2xl p-10 flex flex-col items-center border-4 border-[#B6B09F] scale-105 z-10 relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#B6B09F] text-white text-xs font-bold px-4 py-1 rounded-full shadow">Most Popular</div>
              <h3 className="text-2xl font-bold mb-2">Professional</h3>
              <div className="text-4xl font-black text-[#B6B09F] mb-2">$199<span className="text-lg font-medium text-gray-700">/mo</span></div>
              <p className="text-gray-600 mb-6">For growing teams that need advanced insights and integrations.</p>
              <ul className="text-gray-700 space-y-2 mb-6 text-left">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> 100,000 page views/mo</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> Priority email & chat support</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> Advanced analytics & reporting</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> Integrations (Slack, Teams, Zapier)</li>
              </ul>
              <Link to="/contact" className="w-full">
                <AnimatedButton variant="primary" size="md" className="w-full">Get Started</AnimatedButton>
              </Link>
            </div>
            {/* Enterprise Plan */}
            <div className="bg-[#F2F2F2] rounded-2xl shadow-lg p-8 flex flex-col items-center border-2 border-[#B6B09F]/10 hover:shadow-2xl transition-all duration-300">
              <h3 className="text-2xl font-bold mb-2 text-black">Enterprise</h3>
              <div className="text-4xl font-black text-[#B6B09F] mb-2">$399</div>
              <p className="text-gray-700 mb-6">For large organizations with advanced needs and dedicated support.</p>
              <ul className="text-gray-700 space-y-2 mb-6 text-left">
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> Unlimited page views</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> 24/7 phone & account manager</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> Custom integrations & SLAs</li>
                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-[#B6B09F] mr-2" /> SOC 2 compliance & SSO</li>
              </ul>
              <Link to="/contact" className="w-full">
                <AnimatedButton size="md" className="w-full">Customer Sales</AnimatedButton>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-[#EAE4D5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border mx-auto mb-4"
            >
              <CheckCircle className="h-4 w-4 text-[#B6B09F]" />
              <span className="text-sm font-medium">FAQ</span>
            </motion.div>
            <h2 className="text-4xl font-black text-black mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-md text-gray-600">
              Everything you need to know about our pricing and plans.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl p-7 shadow-xl hover:shadow-2xl transition-shadow flex flex-col h-full border border-[#B6B09F]/20 group"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#EAE4D5] flex items-center justify-center group-hover:bg-[#B6B09F] transition-colors">
                    <CheckCircle className="h-5 w-5 text-[#B6B09F] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-black flex-1 leading-snug">{faq.question}</h3>
                </div>
                <p className="text-gray-700 leading-relaxed flex-1 pl-12">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-black to-[#B6B09F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-black">
              Ready to Transform Your User Experience?
            </h2>
            <p className="text-md text-white/90 max-w-2xl mx-auto">
              Join thousands of businesses already using AskToWeb to optimize their digital experiences and increase conversions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="w-full sm:w-auto">
                <AnimatedButton 
                  variant="secondary" 
                  size="lg"
                  className="bg-white text-black hover:bg-black border-white w-full"
                >
                  Start Your Free Trial
                </AnimatedButton>
              </Link>
            </div>

            <p className="text-sm text-white/70">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;