'use client';

import { motion } from 'framer-motion';
import { Monitor, Cloud, Check } from 'lucide-react';

interface ComparisonSlideProps {
  data: {
    title: string;
    comparisons?: {
      left: { title: string; items: string[] };
      right: { title: string; items: string[] };
    };
  };
}

export default function ComparisonSlide({ data }: ComparisonSlideProps) {
  const { left, right } = data.comparisons || { left: { title: '', items: [] }, right: { title: '', items: [] } };

  return (
    <div className="h-full flex flex-col justify-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
      >
        {data.title}
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-500/30 p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <Monitor className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-blue-300">{left.title}</h3>
          </div>
          <ul className="space-y-3">
            {left.items.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-3 text-gray-300"
              >
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-gradient-to-br from-purple-900/40 to-purple-800/20 border border-purple-500/30 p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <Cloud className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-2xl font-bold text-purple-300">{right.title}</h3>
          </div>
          <ul className="space-y-3">
            {right.items.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-start gap-3 text-gray-300"
              >
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
