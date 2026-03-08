'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SlideNavigatorProps {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  titles: string[];
}

export default function SlideNavigator({
  current,
  total,
  onPrev,
  onNext,
  titles,
}: SlideNavigatorProps) {
  return (
    <>
      {/* Navigation Buttons */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrev}
          disabled={current === 0}
          className="p-3 rounded-full bg-gray-800/80 backdrop-blur-sm border border-gray-700 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-700/80 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </motion.button>
      </div>

      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={onNext}
          disabled={current === total - 1}
          className="p-3 rounded-full bg-gray-800/80 backdrop-blur-sm border border-gray-700 text-white disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-700/80 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Page Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <div className="flex items-center gap-2 bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-700">
          <AnimatePresence mode="wait">
            <motion.span
              key={current}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-cyan-400 font-semibold"
            >
              {current + 1}
            </motion.span>
          </AnimatePresence>
          <span className="text-gray-500">/</span>
          <span className="text-gray-400">{total}</span>
        </div>
      </div>

      {/* Slide Title */}
      <div className="fixed top-8 left-8 z-50">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-800/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-gray-700"
        >
          <span className="text-sm text-gray-400">当前章节</span>
          <h3 className="text-white font-semibold">{titles[current]}</h3>
        </motion.div>
      </div>
    </>
  );
}
