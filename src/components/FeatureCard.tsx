import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
  variant?: 'default' | 'highlighted';
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description,
  delay = 0,
  variant = 'default'
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`
        relative p-6 rounded-xl shadow-lg transition-all duration-300
        group cursor-pointer overflow-hidden
        ${variant === 'highlighted' 
          ? 'bg-gradient-to-br from-[#B6B09F] to-[#EAE4D5] text-white' 
          : 'bg-white hover:shadow-xl border border-gray-100'
        }
      `}
    >
      {/* Background pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
        <Icon size={128} />
      </div>

      {/* Hover effect overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-[#B6B09F]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={false}
      />

      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          className={`
            w-12 h-12 rounded-lg flex items-center justify-center mb-4
            ${variant === 'highlighted' 
              ? 'bg-white/20' 
              : 'bg-[#EAE4D5] group-hover:bg-[#B6B09F] group-hover:text-white'
            }
            transition-all duration-300
          `}
          whileHover={{ rotate: 5, scale: 1.1 }}
        >
          <Icon size={24} className="transition-colors duration-300" />
        </motion.div>

        {/* Content */}
        <motion.h3
          className={`
            text-xl font-bold mb-2 
            ${variant === 'highlighted' ? 'text-white' : 'text-black'}
          `}
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          {title}
        </motion.h3>

        <p className={`
          text-sm leading-relaxed 
          ${variant === 'highlighted' ? 'text-white/90' : 'text-gray-600'}
        `}>
          {description}
        </p>

        {/* Bottom accent line */}
        <motion.div
          className={`
            mt-4 h-1 rounded-full w-0 group-hover:w-full transition-all duration-500
            ${variant === 'highlighted' ? 'bg-white/30' : 'bg-[#B6B09F]'}
          `}
        />
      </div>

      {/* Shine effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
        initial={{ x: '-100%' }}
        whileHover={{ x: '200%' }}
        transition={{ duration: 0.8 }}
      />
    </motion.div>
  );
};

export default FeatureCard;