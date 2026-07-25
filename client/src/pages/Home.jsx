import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Heart, Shield, Clock, Star, ArrowRight } from 'lucide-react';

const Home = () => {
  const features = [
    { icon: <Brain size={24} />, title: '科学评估', desc: '基于国际通用的心理学量表，确保测试的准确性和可靠性' },
    { icon: <Shield size={24} />, title: '隐私保护', desc: '所有测试数据严格保密，仅用于为您提供个性化分析' },
    { icon: <Clock size={24} />, title: '快速便捷', desc: '5-10分钟完成测试，即时获取详细的评估报告' },
    { icon: <Star size={24} />, title: '专业解读', desc: '由心理学专业知识支撑，为您提供深入的结果分析' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-accent via-purple-500 to-pink-500 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              探索你的内心世界
            </h1>
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              通过专业的心理测评工具，深入了解你的性格特质和心理健康状态
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/mbti" className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white text-accent rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300 no-underline">
                <Brain size={20} />
                <span>开始 MBTI 测试</span>
              </Link>
              <Link to="/depression" className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-white/20 text-white rounded-full font-semibold text-lg backdrop-blur-sm hover:bg-white/30 transition-all duration-300 no-underline">
                <Heart size={20} />
                <span>抑郁自评量表</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Test Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Link to="/mbti" className="block no-underline">
              <div className="card group cursor-pointer border-2 border-transparent hover:border-mbti">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-sm font-medium text-mbti bg-mbti/10 px-3 py-1 rounded-full">性格测试</span>
                    <h3 className="text-2xl font-bold mt-3 mb-2 text-primary">MBTI 性格测试</h3>
                    <p className="text-secondary mb-4">28道精选题目，深入了解你的性格类型、职业倾向和人际关系模式</p>
                  </div>
                  <div className="p-3 bg-mbti/10 rounded-2xl">
                    <Brain className="text-mbti" size={32} />
                  </div>
                </div>
                <div className="flex items-center text-mbti font-medium text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始测试</span>
                  <ArrowRight size={16} className="ml-1" />
                </div>
              </div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link to="/depression" className="block no-underline">
              <div className="card group cursor-pointer border-2 border-transparent hover:border-depression">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-sm font-medium text-blue-500 bg-blue-50 px-3 py-1 rounded-full">心理健康</span>
                    <h3 className="text-2xl font-bold mt-3 mb-2 text-primary">PHQ-9 抑郁自评</h3>
                    <p className="text-secondary mb-4">国际通用的抑郁筛查工具，9道问题快速评估你的心理健康状态</p>
                  </div>
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <Heart className="text-blue-500" size={32} />
                  </div>
                </div>
                <div className="flex items-center text-blue-500 font-medium text-sm group-hover:translate-x-1 transition-transform">
                  <span>开始测试</span>
                  <ArrowRight size={16} className="ml-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-primary mb-4">为什么选择我们</h2>
          <p className="text-secondary max-w-xl mx-auto">我们提供专业、便捷、安全的心理测评服务</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card text-center"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4 text-accent">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-primary mb-2">{feature.title}</h3>
              <p className="text-sm text-secondary">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white/60 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">心理测试平台 - 探索内心，认识自我</p>
          <p className="text-xs mt-2">本测试仅供参考，不构成专业心理诊断。如有需要，请咨询专业心理医生。</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
