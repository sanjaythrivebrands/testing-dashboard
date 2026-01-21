import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

interface KPICardProps {
  label: string;
  value: number;
  color: 'red' | 'amber' | 'blue' | 'green';
  icon?: string;
}

const colorConfig = {
  red: { text: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' },
  amber: { text: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
  blue: { text: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
  green: { text: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
};

export const KPICard: React.FC<KPICardProps> = ({ label, value, color, icon }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const config = colorConfig[color];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      className={`hrms-card ${config.bg} border ${config.border} p-4 sm:p-6`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-xs sm:text-sm font-medium mb-1 sm:mb-2">{label}</p>
          <motion.p
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className={`text-2xl sm:text-3xl font-bold ${config.text}`}
          >
            {value}
          </motion.p>
        </div>
        {icon && (
          <div className={`text-2xl sm:text-4xl ${config.text} opacity-50 ml-2`}>
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
};

