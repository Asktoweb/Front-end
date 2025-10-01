// ...existing code...
import { motion } from 'framer-motion';

import { 
  Upload, 
  Settings, 
  BarChart3, 
  Rocket,
  ArrowRight,
  CheckCircle,
  // ...existing code...
  Clock,
  Users,
  TrendingUp
} from 'lucide-react';
import AnimatedButton from '../components/AnimatedButton';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: Upload,
      title: "Quick Integration",
      description: "Add our lightweight tracking code to your website in under 5 minutes. No complex setup required.",
      details: [
        "Simple JavaScript snippet",
        "WordPress plugin available",
        "No impact on site performance",
        "Works with any CMS or framework"
      ],
      time: "5 minutes"
    },
    {
      number: "02", 
      icon: Settings,
      title: "Configure Monitoring",
      description: "Set up custom monitoring rules, define conversion goals, and configure alerts for your team.",
      details: [
        "Custom conversion tracking",
        "Alert thresholds and notifications",
        "User segment definitions",
        "Team access and permissions"
      ],
      time: "10 minutes"
    },
    {
      number: "03",
      icon: BarChart3,
      title: "Collect & Analyze Data",
      description: "Our AI algorithms start analyzing user behavior patterns and generating actionable insights.",
      details: [
        "Real-time data collection",
        "Machine learning analysis",
        "Behavioral pattern recognition",
        "Automated insight generation"
      ],
      time: "24-48 hours"
    },
    {
      number: "04",
      icon: Rocket,
      title: "Optimize & Improve",
      description: "Implement AI-powered recommendations and watch your UX metrics improve continuously.",
      details: [
        "Prioritized improvement suggestions",
        "A/B testing recommendations",
        "Performance impact tracking",
        "Continuous optimization cycles"
      ],
      time: "Ongoing"
    }
  ];

  // ...existing code...

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[#F2F2F2] to-[#EAE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl lg:text-7xl font-black leading-tight text-center">
              AskToWeb{' '}
             <motion.span
                        initial={{ backgroundColor: '#000' }}
                        animate={{ backgroundColor: ['#000', '#222', '#000'] }}
                        transition={{ duration: 2.5, repeat: Infinity, repeatType: 'loop' }}
                        className="inline-block px-3 py-1 rounded mb-2 text-white"
                        style={{ backgroundColor: '#000' }}
                      >
                        Process
                      </motion.span>
                    </h1>
                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="text-md text-gray-700 max-w-3xl mx-auto text-center"
                    >
                      From integration to optimization in four simple steps. See how easy it is to transform your user experience with AI-powered insights.
                    </motion.p>
                  </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                {/* Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-[#B6B09F] to-black text-white rounded-xl flex items-center justify-center font-bold text-lg">
                      {step.number}
                    </div>
                    <div className="flex items-center space-x-3">
                      <step.icon className="h-8 w-8 text-[#B6B09F]" />
                      <h2 className="text-3xl font-bold text-black">{step.title}</h2>
                    </div>
                  </div>

                  <p className="text-lg text-gray-600 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="space-y-3">
                    {step.details.map((detail, detailIndex) => (
                      <motion.div
                        key={detailIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: detailIndex * 0.1 }}
                        className="flex items-center space-x-3"
                      >
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{detail}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex items-center space-x-4 pt-4">
                    <div className="flex items-center space-x-2 text-[#B6B09F]">
                      <Clock className="h-5 w-5" />
                      <span className="font-semibold">{step.time}</span>
                    </div>
                    {index < steps.length - 1 && (
                      <ArrowRight className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </div>

                {/* Visual */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative bg-[#EAE4D5] rounded-lg sm:rounded-xl md:rounded-2xl p-2 sm:p-4 md:p-8 shadow-lg overflow-hidden flex items-center justify-center min-h-[180px] sm:min-h-[220px] md:min-h-[280px]"
                  >
                    {/* Step Images */}
                    {index === 0 && (
                      <img src="/Quick Integration.png" alt="Quick Integration" className="w-full max-w-3xl h-auto rounded-2xl shadow-xl object-cover sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl transition-all duration-300" />
                    )}
                    {index === 1 && (
                      <img src="/Configure Monitoring.png" alt="Configure Monitoring" className="w-full max-w-3xl h-auto rounded-2xl shadow-xl object-cover sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl transition-all duration-300" />
                    )}
                    {index === 2 && (
                      <img src="/Collect & Analyze Data.png" alt="Collect & Analyze Data" className="w-full max-w-3xl h-auto rounded-2xl shadow-xl object-cover sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl transition-all duration-300" />
                    )}
                    {index === 3 && (
                      <img src="/Optimize & Improve.png" alt="Optimize & Improve" className="w-full h-auto aspect-video rounded-2xl shadow-xl object-center transition-all duration-300" />
                    )}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Flow Diagram */}
      <section className="py-20 bg-[#EAE4D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-black text-black mb-4">
              Complete Process Flow
            </h2>
            <p className="text-xl text-gray-600">
              See how data flows through our system to deliver actionable insights.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <div className="flex flex-col gap-10 md:grid md:grid-cols-4 md:gap-6">
              {[{
                stage: 'Data Collection',
                icon: Upload,
                bg: 'bg-[#F2F2F2]',
                iconColor: 'text-[#B6B09F]',
              }, {
                stage: 'AI Processing',
                icon: Settings,
                bg: 'bg-[#EAE4D5]',
                iconColor: 'text-[#B6B09F]',
              }, {
                stage: 'Insight Generation',
                icon: BarChart3,
                bg: 'bg-[#B6B09F]',
                iconColor: 'text-white',
              }, {
                stage: 'Action Items',
                icon: Rocket,
                bg: 'bg-[#000000]',
                iconColor: 'text-[#B6B09F]',
              }].map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="flex flex-col items-center text-center bg-gradient-to-br from-[#F2F2F2]/60 to-[#EAE4D5]/60 p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-14 h-14 mb-5 rounded-full flex items-center justify-center shadow-lg ${step.bg} relative`}>
                    <step.icon className={`h-7 w-7 ${step.iconColor} drop-shadow-lg`} />
                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold bg-white text-[#B6B09F] shadow border border-[#B6B09F]">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-black mb-2 text-lg md:text-xl">{step.stage}</h3>
                    <div className="text-sm text-gray-700 space-y-1">
                      {index === 0 && (
                        <>
                          <div>User interactions</div>
                          <div>Page performance</div>
                          <div>Conversion events</div>
                        </>
                      )}
                      {index === 1 && (
                        <>
                          <div>Pattern recognition</div>
                          <div>Behavioral analysis</div>
                          <div>Predictive modeling</div>
                        </>
                      )}
                      {index === 2 && (
                        <>
                          <div>UX issues identified</div>
                          <div>Opportunities found</div>
                          <div>Impact prioritized</div>
                        </>
                      )}
                      {index === 3 && (
                        <>
                          <div>Specific recommendations</div>
                          <div>Implementation guides</div>
                          <div>Success metrics</div>
                        </>
                      )}
                    </div>
                  </div>
                  {index < 3 && (
                    <ArrowRight className="h-6 w-6 text-[#B6B09F] mx-auto mt-4 hidden md:block animate-bounce" />
                  )}
                </motion.div>
              ))}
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

export default HowItWorks;