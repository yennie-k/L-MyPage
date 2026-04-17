import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-4">
            <span className="w-12 h-[2px] bg-cyberBlue block"></span>
            About Me
          </h2>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
            저는 <strong className="text-white font-medium">Direct3D 12와 C++</strong> 환경에서 그래픽 파이프라인을 직접 제어하며 게임의 밑바닥부터 쌓아 올리는 과정에 몰입하는 개발자입니다. 하드웨어의 성능을 최대로 끌어내는 최적화와 탄탄한 기초 기술을 바탕으로, 안정적이고 완성도 높은 사용자 경험을 구현하는 것을 지향합니다.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-4">
            <span className="w-12 h-[2px] bg-electricPurple block"></span>
            Vision
          </h2>
          <div className="bg-gray-800/40 backdrop-blur-md border border-gray-700/50 p-8 md:p-10 rounded-2xl shadow-xl">
            <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
              <strong className="text-electricPurple font-medium">기술적 장벽이 재미의 장벽이 되지 않는 세상</strong>을 꿈꿉니다.<br /><br />
              복잡한 엔진 내부 구조와 로우레벨에 대한 깊은 이해를 통해, 오히려 사용자에게는 가장 가볍고 직관적인 플레이 환경을 제공하고자 합니다.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
