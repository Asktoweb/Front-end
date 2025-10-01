import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface HealthMeterProps {
  score: number;
  size?: 'small' | 'medium' | 'large';
  animated?: boolean;
}

const HealthMeter: React.FC<HealthMeterProps> = ({ 
  score, 
  size = 'medium',
  animated = true 
}) => {
  const [displayScore, setDisplayScore] = useState(0);

  const dimensions = {
    small: { size: 80, fontSize: 'text-lg' },
    medium: { size: 140, fontSize: 'text-2xl' },
    large: { size: 220, fontSize: 'text-4xl' }
  };
  const { size: ringSize, fontSize } = dimensions[size];
  const stroke = 14;
  const radius = (ringSize - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  // Animate score counting up
  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => {
        const increment = score / 50;
        let current = 0;
        const interval = setInterval(() => {
          current += increment;
          if (current >= score) {
            setDisplayScore(score);
            clearInterval(interval);
          } else {
            setDisplayScore(Math.floor(current));
          }
        }, 30);
        return () => clearInterval(interval);
      }, 200);
      return () => clearTimeout(timer);
    } else {
      setDisplayScore(score);
    }
  }, [score, animated]);



  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10B981'; // Green
    if (score >= 60) return '#F59E0B'; // Yellow
    return '#EF4444'; // Red
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Fair';
    return 'Poor';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: ringSize, height: ringSize }}>
        <svg width={ringSize} height={ringSize} viewBox={`0 0 ${ringSize} ${ringSize}`}>
          {/* Background ring */}
          <circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={radius}
            fill="none"
            stroke="#EAE4D5"
            strokeWidth={stroke}
          />
          {/* Progress ring with gradient and glow */}
          <defs>
            <linearGradient id="health-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor={getScoreColor(displayScore)} floodOpacity="0.7" />
            </filter>
          </defs>
          <motion.circle
            cx={ringSize / 2}
            cy={ringSize / 2}
            r={radius}
            fill="none"
            stroke="url(#health-gradient)"
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - (displayScore / 100) * circumference}
            strokeLinecap="round"
            filter="url(#glow)"
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - (displayScore / 100) * circumference }}
            transition={{ duration: 2, ease: 'easeOut' }}
            style={{ transition: 'filter 0.3s' }}
          />
        </svg>
        {/* Score Display */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
            className={`${fontSize} font-black text-center drop-shadow-lg`}
            style={{ color: getScoreColor(displayScore) }}
          >
            {displayScore}
          </motion.div>
          <div className="text-xs text-gray-600 font-semibold tracking-wide mt-1">
            {getScoreLabel(displayScore)}
          </div>
        </div>
      </div>
      {size !== 'small' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="text-center mt-2"
        >
          <div className="text-sm font-semibold">UX Health Score</div>
          <div className="text-xs text-gray-600">Real-time monitoring</div>
        </motion.div>
      )}
    </div>
  );
};

export default HealthMeter;