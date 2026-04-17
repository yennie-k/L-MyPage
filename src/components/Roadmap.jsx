import React from 'react';
import { motion } from 'framer-motion';
import { Gamepad2, Globe2 } from 'lucide-react';

const Roadmap = () => {
  const cards = [
    {
      title: 'Solo Project',
      icon: <Gamepad2 className="w-10 h-10 text-cyberBlue" />,
      description: '탄탄한 기술력을 집약한 개인 프로젝트를 완성하여 스팀(Steam)에 정식 출시하는 것을 첫 번째 이정표로 삼고 있습니다.',
      accent: 'border-cyberBlue/50',
      shadow: 'hover:shadow-cyberBlue/20',
    },
    {
      title: 'Multiplayer Platform',
      icon: <Globe2 className="w-10 h-10 text-electricPurple" />,
      description: '이후 별도의 설치 없이 링크만으로 전 세계 유저가 즉각 접속할 수 있는 초경량 실시간 멀티플레이어 게임 환경(Web-based)을 구축하고자 합니다.',
      accent: 'border-electricPurple/50',
      shadow: 'hover:shadow-electricPurple/20',
    }
  ];

  return (
    <section className="py-24 px-6 relative bg-gray-900/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Roadmap</h2>
          <p className="text-gray-400 text-lg">앞으로의 목표와 비전을 향한 여정</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className={`bg-gray-800/60 backdrop-blur-sm border border-gray-700 p-8 md:p-10 rounded-3xl transition-all duration-300 hover:border-gray-500 shadow-xl ${card.shadow}`}
            >
              <div className="bg-gray-900/50 w-20 h-20 rounded-2xl flex items-center justify-center mb-8 border border-gray-700/50">
                {card.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                {card.title}
              </h3>
              <p className="text-gray-400 text-lg leading-relaxed">
                {card.description}
              </p>
              
              {/* Decorative line */}
              <div className={`w-12 h-1 mt-8 bg-gray-700 rounded-full transition-colors duration-300 ${card.accent}`}></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
