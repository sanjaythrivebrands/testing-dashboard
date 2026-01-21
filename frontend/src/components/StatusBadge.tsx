import { motion } from 'framer-motion';
import type { SolvingStatus } from '../types';

interface StatusBadgeProps {
  status: SolvingStatus;
  className?: string;
}

const statusConfig = {
  Open: {
    bg: 'bg-red-100',
    text: 'text-status-red',
  },
  'In Progress': {
    bg: 'bg-amber-100',
    text: 'text-status-amber',
  },
  Resolved: {
    bg: 'bg-blue-100',
    text: 'text-status-blue',
  },
  Closed: {
    bg: 'bg-green-100',
    text: 'text-status-green',
  },
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className = '' }) => {
  const config = statusConfig[status];

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text} ${className}`}
    >
      {status}
    </motion.span>
  );
};

