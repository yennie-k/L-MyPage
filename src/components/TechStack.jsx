import React from 'react';
import { motion } from 'framer-motion';

const TechStack = () => {
  const technologies = [
    { name: 'C++', category: 'Core Language', color: 'from-blue-600 to-blue-400' },
    { name: 'Direct3D 12', category: 'Graphics API', color: 'from-green-600 to-green-400' },
    { name: 'Socket.io', category: 'Networking', color: 'from-gray-300 to-gray-100', textSpace: 'text-gray-900' },
    { name: 'React', category: 'Frontend', color: 'from-cyan-500 to-blue-500' },
    { name: 'Cloudflare', category: 'Infrastructure', color: 'from-orange-500 to-amber-500' },
  ];

  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-5xl mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-4xl font-extrabold mb-4">Tech Stack</h2>
          <p className="text-gray-400 text-lg">안정적이고 최적화된 경험을 위한 기술 기반</p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 transition-opacity duration-300 group-hover:opacity-20 rounded-2xl blur-lg pointer-events-none ${tech.color}"></div>
              <div className="bg-gray-800/80 border border-gray-700 px-6 py-4 rounded-xl flex flex-col items-center justify-center min-w-[140px] shadow-lg relative z-10 transition-colors group-hover:border-gray-500">
                <span className={`text-transparent bg-clip-text bg-gradient-to-br font-bold text-xl mb-1 ${tech.color}`}>
                  {tech.name}
                </span>
                <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
                  {tech.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
