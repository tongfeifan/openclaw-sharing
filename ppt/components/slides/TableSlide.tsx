'use client';

import { motion } from 'framer-motion';

interface TableSlideProps {
  data: {
    title: string;
    table?: {
      headers: string[];
      rows: string[][];
    };
  };
}

export default function TableSlide({ data }: TableSlideProps) {
  const { headers, rows } = data.table || { headers: [], rows: [] };

  return (
    <div className="h-full flex flex-col justify-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
      >
        {data.title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="overflow-hidden rounded-2xl border border-gray-700/50 bg-gray-800/30 backdrop-blur-sm"
      >
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-gray-700/50">
              {headers.map((header, index) => (
                <th
                  key={index}
                  className="px-6 py-4 text-left text-sm font-semibold text-gray-200 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <motion.tr
                key={rowIndex}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + rowIndex * 0.1 }}
                className="border-b border-gray-700/30 hover:bg-gray-700/20 transition-colors"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-6 py-4 text-sm ${
                      cellIndex === 0
                        ? 'font-medium text-white'
                        : 'text-gray-300'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
