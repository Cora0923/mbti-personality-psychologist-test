import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Link } from 'react-router-dom';
import { Heart, ChevronLeft, ChevronRight, AlertTriangle, ArrowRight, RefreshCw, Phone, ShieldCheck, Info } from 'lucide-react';

const DepressionTest = () => {
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
  const [options, setOptions] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const fetchQuestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/depression/questions');
      setQuestions(res.data.questions);
      setOptions(res.data.options);
      setTitle(res.data.title);
      setDescription(res.data.description);
      setAnswers(new Array(res.data.questions.length).fill(null));
    } catch (err) {
      setError(err.response?.data?.message || err.message || '加载题目失败，请检查网络连接');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  const handleAnswer = (value) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = value;
    setAnswers(newAnswers);
    if (currentIndex < questions.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 300);
    }
  };

  const handleSubmit = async () => {
    if (answers.includes(null)) return;
    if (!user) {
      alert('请先登录后再提交测试');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/depression/submit', { answers });
      setResult(res.data);
    } catch (err) {
      alert(err.response?.data?.message || '提交失败');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setCurrentIndex(0);
    setAnswers(new Array(questions.length).fill(null));
  };

  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  // 错误状态
  if (error && !questions.length) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="text-red-400" size={40} />
          </div>
          <h2 className="text-2xl font-bold text-primary mb-3">加载失败</h2>
          <p className="text-secondary mb-6">{error}</p>
          <p className="text-sm text-secondary/60 mb-6">请确保后端服务已启动，然后重试。</p>
          <button
            onClick={fetchQuestions}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <RefreshCw size={18} />
            <span>重新加载</span>
          </button>
        </div>
      </div>
    );
  }

  // 加载状态
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-depression/20 border-t-depression rounded-full animate-spin mx-auto mb-4" />
          <p className="text-secondary">加载题目中...</p>
        </div>
      </div>
    );
  }

  // 结果页面
  if (result) {
    const { totalScore, severity } = result;
    const scorePercent = (totalScore / 27) * 100;
    const isHighRisk = totalScore >= 15;

    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card text-center mb-8"
        >
          <div className="w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: severity.color + '15' }}>
            <Heart size={48} style={{ color: severity.color }} />
          </div>
          <h2 className="text-2xl font-bold text-primary mb-2">测试结果</h2>
          <div className="text-5xl font-bold my-4" style={{ color: severity.color }}>
            {totalScore}<span className="text-2xl text-secondary"> / 27</span>
          </div>
          <h3 className="text-xl font-semibold mb-3" style={{ color: severity.color }}>
            {severity.label}
          </h3>
          <p className="text-secondary max-w-lg mx-auto">{severity.description}</p>
        </motion.div>

        {/* 分数条 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-6"
        >
          <h3 className="text-lg font-semibold text-primary mb-4">得分详情</h3>
          <div className="relative h-6 bg-gray-100 rounded-full overflow-hidden mb-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${scorePercent}%` }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ backgroundColor: severity.color }}
            />
          </div>
          <div className="flex justify-between text-xs text-secondary">
            <span>0 - 无症状</span>
            <span>5 - 轻度</span>
            <span>10 - 中度</span>
            <span>15 - 中重度</span>
            <span>20 - 重度</span>
            <span>27</span>
          </div>
        </motion.div>

        {/* 各题回答详情 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="card mb-6"
        >
          <h3 className="text-lg font-semibold text-primary mb-4">各题得分</h3>
          <div className="space-y-3">
            {questions.map((q, i) => (
              <div key={q.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex-1">
                  <span className="text-sm text-primary">{q.text}</span>
                </div>
                <div className="ml-4 flex items-center space-x-2">
                  <div className="flex space-x-1">
                    {[0, 1, 2, 3].map((v) => (
                      <div
                        key={v}
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          answers[i] === v
                            ? 'text-white'
                            : 'bg-gray-100 text-gray-400'
                        }`}
                        style={answers[i] === v ? { backgroundColor: severity.color } : {}}
                      >
                        {v}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 专业建议 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card mb-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <ShieldCheck className="text-accent" size={20} />
            <h3 className="text-lg font-semibold text-primary">专业建议</h3>
          </div>
          {totalScore <= 4 ? (
            <ul className="space-y-2 text-secondary text-sm">
              <li className="flex items-start space-x-2"><span className="text-green-500 mt-0.5">-</span><span>保持规律的生活作息和健康的饮食习惯</span></li>
              <li className="flex items-start space-x-2"><span className="text-green-500 mt-0.5">-</span><span>坚持适度的体育锻炼，如散步、瑜伽</span></li>
              <li className="flex items-start space-x-2"><span className="text-green-500 mt-0.5">-</span><span>维持良好的社交关系，与亲友保持联系</span></li>
              <li className="flex items-start space-x-2"><span className="text-green-500 mt-0.5">-</span><span>学习压力管理技巧，如冥想和深呼吸</span></li>
            </ul>
          ) : totalScore <= 9 ? (
            <ul className="space-y-2 text-secondary text-sm">
              <li className="flex items-start space-x-2"><span className="text-yellow-500 mt-0.5">-</span><span>尝试记录情绪日记，关注情绪变化规律</span></li>
              <li className="flex items-start space-x-2"><span className="text-yellow-500 mt-0.5">-</span><span>增加社交活动，不要孤立自己</span></li>
              <li className="flex items-start space-x-2"><span className="text-yellow-500 mt-0.5">-</span><span>培养兴趣爱好，给自己设定小目标</span></li>
              <li className="flex items-start space-x-2"><span className="text-yellow-500 mt-0.5">-</span><span>如持续感到不适，可考虑咨询心理咨询师</span></li>
            </ul>
          ) : totalScore <= 14 ? (
            <ul className="space-y-2 text-secondary text-sm">
              <li className="flex items-start space-x-2"><span className="text-orange-500 mt-0.5">-</span><span>建议预约专业心理咨询师进行评估</span></li>
              <li className="flex items-start space-x-2"><span className="text-orange-500 mt-0.5">-</span><span>与信任的人分享你的感受</span></li>
              <li className="flex items-start space-x-2"><span className="text-orange-500 mt-0.5">-</span><span>保持规律作息，适度运动</span></li>
              <li className="flex items-start space-x-2"><span className="text-orange-500 mt-0.5">-</span><span>避免饮酒和自我用药</span></li>
            </ul>
          ) : (
            <ul className="space-y-2 text-secondary text-sm">
              <li className="flex items-start space-x-2"><span className="text-red-500 mt-0.5">-</span><span>强烈建议尽快寻求专业精神科医生的帮助</span></li>
              <li className="flex items-start space-x-2"><span className="text-red-500 mt-0.5">-</span><span>如有自伤念头，请立即寻求帮助</span></li>
              <li className="flex items-start space-x-2"><span className="text-red-500 mt-0.5">-</span><span>告知信任的家人或朋友你的状况</span></li>
              <li className="flex items-start space-x-2"><span className="text-red-500 mt-0.5">-</span><span>遵循医生的治疗建议，按时服药</span></li>
            </ul>
          )}
        </motion.div>

        {/* 高分警告 */}
        {isHighRisk && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-red-50 border-2 border-red-200 rounded-2xl p-6 mb-6"
          >
            <div className="flex items-start space-x-3">
              <AlertTriangle className="text-red-500 mt-1 flex-shrink-0" size={24} />
              <div>
                <h4 className="text-lg font-bold text-red-700 mb-2">重要提醒</h4>
                <p className="text-red-600 text-sm mb-4">
                  您的测试结果显示可能存在较严重的抑郁症状。这不是一个正式的诊断，但我们强烈建议您尽快寻求专业帮助。
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* 求助资源 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="card mb-8"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Phone className="text-accent" size={20} />
            <h3 className="text-lg font-semibold text-primary">求助热线</h3>
          </div>
          <div className="space-y-3">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-semibold text-primary text-sm">全国心理援助热线</p>
              <p className="text-2xl font-bold text-accent">400-161-9995</p>
              <p className="text-xs text-secondary mt-1">24小时免费服务</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-semibold text-primary text-sm">北京心理危机研究与干预中心</p>
              <p className="text-2xl font-bold text-accent">010-82951332</p>
              <p className="text-xs text-secondary mt-1">24小时免费服务</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-semibold text-primary text-sm">生命热线</p>
              <p className="text-2xl font-bold text-accent">400-821-1215</p>
              <p className="text-xs text-secondary mt-1">每天 8:00-22:00</p>
            </div>
          </div>
        </motion.div>

        {/* 免责声明 */}
        <div className="flex items-start space-x-2 text-xs text-secondary/60 mb-8 px-4">
          <Info size={14} className="flex-shrink-0 mt-0.5" />
          <p>PHQ-9 是抑郁症筛查工具，仅供参考，不能替代专业诊断。如您感到困扰，请咨询专业医疗人员。</p>
        </div>

        <div className="flex justify-center space-x-4">
          <button onClick={handleReset} className="btn-secondary inline-flex items-center space-x-2">
            <RefreshCw size={18} />
            <span>重新测试</span>
          </button>
          <Link to="/" className="btn-primary inline-flex items-center space-x-2 no-underline">
            <span>返回首页</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  // 答题页面
  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      {/* 标题信息 */}
      <div className="card mb-6">
        <h1 className="text-2xl font-bold text-primary mb-2">{title}</h1>
        <p className="text-secondary text-sm">{description}</p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-secondary mb-2">
          <span>第 {currentIndex + 1} / {questions.length} 题</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%`, backgroundColor: '#74B9FF' }} />
        </div>
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="card"
        >
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-sm font-medium text-blue-500 bg-blue-50 px-3 py-1 rounded-full">
              {questions[currentIndex]?.category}
            </span>
          </div>
          <h2 className="text-xl font-semibold text-primary mb-6">
            {questions[currentIndex]?.text}
          </h2>

          <div className="space-y-3">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                  answers[currentIndex] === option.value
                    ? 'border-blue-400 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-200'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                    answers[currentIndex] === option.value
                      ? 'bg-blue-400 text-white'
                      : 'bg-gray-100 text-secondary'
                  }`}>
                    {option.value}
                  </span>
                  <div>
                    <span className="font-medium text-primary">{option.text}</span>
                    <p className="text-xs text-secondary mt-1">{option.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-8">
        <button
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
          className="inline-flex items-center space-x-1 text-secondary hover:text-primary disabled:opacity-30 transition-colors"
        >
          <ChevronLeft size={18} />
          <span>上一题</span>
        </button>

        {currentIndex === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={answers.includes(null) || submitting}
            className="btn-primary inline-flex items-center space-x-2 disabled:opacity-50"
            style={{ backgroundColor: '#74B9FF' }}
          >
            <span>{submitting ? '提交中...' : '查看结果'}</span>
            <ArrowRight size={18} />
          </button>
        ) : (
          <button
            onClick={() => setCurrentIndex(currentIndex + 1)}
            disabled={answers[currentIndex] === null}
            className="inline-flex items-center space-x-1 text-blue-500 hover:text-blue-600 disabled:opacity-30 transition-colors"
          >
            <span>下一题</span>
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      {/* Question dots */}
      <div className="flex justify-center mt-8 flex-wrap gap-1">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === currentIndex ? 'bg-blue-400 scale-125' :
              answers[i] !== null ? 'bg-blue-200' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default DepressionTest;
