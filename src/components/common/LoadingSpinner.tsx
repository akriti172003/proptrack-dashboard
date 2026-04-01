import React from 'react';
import { motion } from 'motion/react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex-1 flex items-center justify-center min-h-[400px]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full"
      />
    </div>
  );
};

export default LoadingSpinner;
