'use client';

import { motion } from 'framer-motion';
import { Clock, MessageSquare, Database, Smile } from 'lucide-react';

interface CardsSlideProps {
  data: {
    title: string;
    cards?: {
      icon: string;
      title: string;
      description: string;
    }[];
  };
}

const iconMap: { [key: string]: React.ReactNode } = {
  clock: <Clock className="w-8 h-8" />,
  message: <MessageSquare className="w-8 h-8" />,
  database: <Database className="w-8 h-8" />,
  smile: <Smile className="w-8 h-8" />,
};

export default function CardsSlide({ data }: CardsSlideProps) {
  const cards = data.cards || [];

  return (
    <div className="h-full flex flex-col justify-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
      >
        {data.title}
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 hover:border-blue-500/30 transition-all group"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-colors">
                <div className="text-blue-400 group-hover:text-blue-300 transition-colors">
                  {iconMap[card.icon] || <Smile className="w-8 h-8" />}
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{card.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
