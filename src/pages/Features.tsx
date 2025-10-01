import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, 
  BarChart3, 
  Shield, 
  Zap, 
  Users, 
  TrendingUp,
  Eye,
  Clock,
  AlertTriangle,
  Brain,
  Globe,
  Smartphone
} from 'lucide-react';
import FeatureCard from '../components/FeatureCard';
import AnimatedButton from '../components/AnimatedButton';
import { Link } from 'react-router-dom';
import HealthMeter from '../components/HealthMeter';

const Features = () => {
  const mainFeatures = [
    {
      icon: Activity,
      title: "Real-time UX Monitoring",
      description: "Monitor user interactions in real-time with advanced tracking and instant notifications for critical UX issues.",
      details: [
        "Live user session recordings",
        "Real-time heatmap generation",
        "Instant alert notifications",
        "Custom monitoring rules"
      ]
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics Dashboard",
      description: "Comprehensive analytics with AI-powered insights to understand user behavior patterns and optimization opportunities.",
      details: [
        "Conversion funnel analysis",
        "User journey mapping",
        "A/B testing integration",
        "Custom reporting tools"
      ]
    },
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description: "Machine learning algorithms that analyze user behavior and provide actionable recommendations for UX improvements.",
      details: [
        "Predictive user behavior analysis",
        "Automated issue detection",
        "Personalization recommendations",
        "Intelligent alerts and suggestions"
      ]
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security with SOC 2 compliance, end-to-end encryption, and comprehensive data protection.",
      details: [
        "SOC 2 Type II certified",
        "End-to-end encryption",
        "GDPR & CCPA compliant",
        "Role-based access control"
      ]
    }
  ];

  const additionalFeatures = [
    { icon: Eye, title: "Session Recordings", description: "Watch user sessions to understand behavior patterns" },
    { icon: Clock, title: "Performance Monitoring", description: "Track page load times and performance metrics" },
    { icon: AlertTriangle, title: "Error Tracking", description: "Automatically detect and report UX errors" },
    { icon: Users, title: "User Segmentation", description: "Segment users based on behavior and demographics" },
    { icon: Globe, title: "Global CDN", description: "Fast performance worldwide with edge locations" },
    { icon: Smartphone, title: "Mobile Optimization", description: "Specialized mobile UX monitoring and analytics" }
  ];

  const benefits = [
    "Increase conversion rates by up to 34%",
    "Reduce bounce rates and improve engagement",
    "Identify UX issues before they impact users",
    "Make data-driven design decisions",
    "Improve overall user satisfaction",
    "Optimize for mobile and desktop experiences"
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#F2F2F2] to-[#EAE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl lg:text-7xl font-black leading-tight text-center">
                      Powerful{' '}
                      <motion.span
                        initial={{ backgroundColor: '#000' }}
                        animate={{ backgroundColor: ['#000', '#222', '#000'] }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatType: 'loop' }}
                        className="inline-block px-3 py-1 rounded mb-2 text-white"
                        style={{ backgroundColor: '#000' }}
                      >
                        Features
                      </motion.span>
                    </h1>
                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-md text-gray-700 max-w-3xl mx-auto text-center"
                    >
                      Discover comprehensive tools designed to help enterprise teams monitor, analyze, and optimize user experiences at scale.
                    </motion.p>
                  </div>
        </div>
      </section>

      {/* Main Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {mainFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 bg-[#EAE4D5] rounded-xl flex items-center justify-center">
                        <feature.icon className="h-8 w-8 text-[#B6B09F]" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-black">{feature.title}</h2>
                      </div>
                    </div>
                    
                    <p className="text-lg text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>

                    <div className="space-y-3">
                      {feature.details.map((detail, detailIndex) => (
                        <motion.div
                          key={detailIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: detailIndex * 0.1 }}
                          className="flex items-center space-x-3"
                        >
                          <div className="w-2 h-2 bg-[#B6B09F] rounded-full"></div>
                          <span className="text-gray-700">{detail}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-[#EAE4D5] rounded-2xl p-8 shadow-lg"
                  >
                    {/* Interactive Demo Placeholder */}
                    <div className="bg-white rounded-xl p-6 shadow-inner">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold">Interactive Demo</h3>
                        <div className="flex space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                      </div>
                      
                      {index === 0 && (
                        <div className="space-y-4">
                          <div className="h-32 rounded-lg flex items-center justify-center overflow-hidden bg-gray-100">
                            <img
                              src={"/Real-time UX Monitoring.png"}
                              alt="Live User Activity"
                              className="object-cover w-full h-full"
                            />
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {[...Array(3)].map((_, i) => (
                              <div key={i} className="h-16 bg-gray-100 rounded flex items-center justify-center">
                                <span className="text-xs">Metric {i + 1}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {index === 1 && (
                        <div className="space-y-4">
                          <div className="h-40 rounded-lg flex items-center justify-center overflow-hidden bg-gray-100">
                            <img
                              src={"/Advanced Analytics Dashboard.png"}
                              alt="Analytics Dashboard"
                              className="object-cover w-full h-full"
                            />
                          </div>
                          <div className="flex justify-center">
                            <HealthMeter score={78} size="small" animated={false} />
                          </div>
                        </div>
                      )}

                      {index === 2 && (
                        <div className="space-y-4">
                          <div className="h-32 rounded-lg flex items-center justify-center overflow-hidden bg-gray-100">
                            <img
                              src={"/AI-Powered Insights.png"}
                              alt="AI Insights Engine"
                              className="object-cover w-full h-full"
                            />
                          </div>
                          <div className="space-y-2">
                            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-[#B6B09F]"
                                initial={{ width: 0 }}
                                whileInView={{ width: '75%' }}
                                transition={{ duration: 2, delay: 0.5 }}
                              />
                            </div>
                            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full bg-[#B6B09F]"
                                initial={{ width: 0 }}
                                whileInView={{ width: '60%' }}
                                transition={{ duration: 2, delay: 1 }}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {index === 3 && (
                        <div className="space-y-4">
                          <div className="h-32 rounded-lg flex items-center justify-center overflow-hidden bg-gray-100">
                            <img
                              src={"/Enterprise Security.png"}
                              alt="Enterprise Security"
                              className="object-cover w-full h-full"
                            />
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-green-600">SOC 2</div>
                            <div className="text-sm text-gray-600">Certified Secure</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-[#EAE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-black mb-4">
              Additional Powerful Features
            </h2>
            <p className="text-xl text-gray-600">
              Even more tools to help you understand and optimize user experience.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-black text-black mb-6">
                Benefits You'll Experience
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Our comprehensive feature set delivers measurable results for your business.
              </p>

              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 group"
                  >
                    <TrendingUp className="h-6 w-6 text-[#B6B09F] group-hover:scale-110 transition-transform" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-gradient-to-br from-[#B6B09F] to-black rounded-2xl p-8 text-white shadow-2xl flex flex-col items-center justify-center min-h-[340px]">
                <div className="w-full h-64 bg-gray-200 rounded-xl flex items-center justify-center">
                  <img
                    src={"/Benefits You'll Experience.png"}
                    alt="Benefits You'll Experience"
                    className="object-cover w-full h-full rounded-xl"
                    style={{ maxHeight: '16rem' }}
                  />
                </div>
              </div>
            </motion.div>
          </div>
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

export default Features;