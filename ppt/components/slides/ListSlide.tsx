'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

interface ListSlideProps {
  data: {
    title: string;
    subtitle?: string;
    items?: string[];
  };
}

export default function ListSlide({ data }: ListSlideProps) {
  return (
    <div className="h-full flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          {data.title}
        </h2>
        {data.subtitle && (
          <p className="text-xl text-gray-400 mt-2">{data.subtitle}</p>
        )}
      </motion.div>

      <div className="space-y-4">
        {data.items?.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-4 p-4 rounded-xl bg-gray-800/50 border border-gray-700/50 hover:border-blue-500/30 transition-colors"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg text-gray-200 leading-relaxed">{item}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
