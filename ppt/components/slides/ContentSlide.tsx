'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

interface ContentSlideProps {
  data: {
    title: string;
    subtitle?: string;
    content?: string;
    items?: string[];
  };
}

export default function ContentSlide({ data }: ContentSlideProps) {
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

      {data.content && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20"
        >
          <p className="text-xl text-gray-200 leading-relaxed">{data.content}</p>
        </motion.div>
      )}

      {data.items && data.items.length > 0 && (
        <div className="grid md:grid-cols-2 gap-4">
          {data.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-start gap-3 p-4 rounded-lg bg-gray-800/50 border border-gray-700/50"
            >
              <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <span className="text-gray-200">{item}</span>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
