'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface TitleSlideProps {
  data: {
    title: string;
    subtitle?: string;
    content?: string;
  };
}

export default function TitleSlide({ data }: TitleSlideProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center h-full">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="mb-8"
      >
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
          <Sparkles className="w-12 h-12 text-white" />
        </div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-6"
      >
        {data.title}
      </motion.h1>

      {data.subtitle && (
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-2xl md:text-3xl text-gray-400 mb-8"
        >
          {data.subtitle}
        </motion.h2>
      )}

      {data.content && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-xl text-gray-500 max-w-2xl"
        >
          {data.content}
        </motion.p>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-12 flex items-center gap-2 text-gray-500"
      >
        <span className="text-sm">按</span>
        <kbd className="px-2 py-1 bg-gray-800 rounded text-xs border border-gray-700">←</kbd>
        <kbd className="px-2 py-1 bg-gray-800 rounded text-xs border border-gray-700">→</kbd>
        <span className="text-sm">切换页面</span>
      </motion.div>
    </div>
  );
}
