import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Link } from 'react-router-dom';
import { Brain, ChevronLeft, ChevronRight, RotateCcw, AlertTriangle, Briefcase, Heart, ArrowRight, RefreshCw } from 'lucide-react';

const MBTITest = () => {
  const { user } = useAuth();
  const [questions, setQuestions] = useState([]);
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
      const res = await api.get('/mbti/questions');
      setQuestions(res.data.questions);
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
    // 自动跳到下一题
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
      const res = await api.post('/mbti/submit', { answers });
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
          <div className="w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-secondary">加载题目中...</p>
        </div>
      </div>
    );
  }

  // 结果页面
  if (result) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card text-center mb-8"
        >
          <div className="w-24 h-24 bg-mbti/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Brain className="text-mbti" size={48} />
          </div>
          <h2 className="text-5xl font-bold text-mbti mb-2">{result.result}</h2>
          <h3 className="text-2xl font-semibold text-primary mb-4">{result.typeInfo.name}</h3>
          <p className="text-secondary max-w-lg mx-auto">{result.typeInfo.description}</p>
        </motion.div>

        {/* 维度分析 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-6"
        >
          <h3 className="text-lg font-semibold text-primary mb-6">维度分析</h3>
          <div className="space-y-4">
            {[
              { left: 'E (外向)', right: 'I (内向)', leftScore: result.scores.E, rightScore: result.scores.I },
              { left: 'S (感觉)', right: 'N (直觉)', leftScore: result.scores.S, rightScore: result.scores.N },
              { left: 'T (思考)', right: 'F (情感)', leftScore: result.scores.T, rightScore: result.scores.F },
              { left: 'J (判断)', right: 'P (感知)', leftScore: result.scores.J, rightScore: result.scores.P },
            ].map((dim, i) => {
              const total = dim.leftScore + dim.rightScore;
              const leftPercent = total > 0 ? (dim.leftScore / total) * 100 : 50;
              return (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className={leftPercent >= 50 ? 'font-semibold text-accent' : 'text-secondary'}>{dim.left}: {dim.leftScore}</span>
                    <span className={leftPercent < 50 ? 'font-semibold text-accent' : 'text-secondary'}>{dim.right}: {dim.rightScore}</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden flex">
                    <div className="bg-accent h-full rounded-l-full transition-all duration-1000" style={{ width: `${leftPercent}%` }} />
                    <div className="bg-gray-300 h-full rounded-r-full transition-all duration-1000" style={{ width: `${100 - leftPercent}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* 职业建议 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card mb-6"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Briefcase className="text-accent" size={20} />
            <h3 className="text-lg font-semibold text-primary">适合的职业方向</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {result.typeInfo.career.map((career, i) => (
              <span key={i} className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
                {career}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 人际关系 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card mb-8"
        >
          <div className="flex items-center space-x-2 mb-4">
            <Heart className="text-accent" size={20} />
            <h3 className="text-lg font-semibold text-primary">人际关系模式</h3>
          </div>
          <p className="text-secondary">{result.typeInfo.relationship}</p>
        </motion.div>

        <div className="flex justify-center space-x-4">
          <button onClick={handleReset} className="btn-secondary inline-flex items-center space-x-2">
            <RotateCcw size={18} />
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
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-secondary mb-2">
          <span>第 {currentIndex + 1} / {questions.length} 题</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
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
          <div className="text-sm text-accent font-medium mb-3">
            维度: {{ EI: '外向/内向', SN: '感觉/直觉', TF: '思考/情感', JP: '判断/感知' }[questions[currentIndex]?.dimension]}
          </div>
          <h2 className="text-xl font-semibold text-primary mb-8">
            {questions[currentIndex]?.text}
          </h2>

          <div className="space-y-4">
            <button
              onClick={() => handleAnswer(0)}
              className={`w-full p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                answers[currentIndex] === 0
                  ? 'border-accent bg-accent/5 text-accent'
                  : 'border-gray-200 hover:border-accent/50 text-primary'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  answers[currentIndex] === 0 ? 'bg-accent text-white' : 'bg-gray-100 text-secondary'
                }`}>A</span>
                <span className="font-medium">{questions[currentIndex]?.optionA}</span>
              </div>
            </button>

            <button
              onClick={() => handleAnswer(1)}
              className={`w-full p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                answers[currentIndex] === 1
                  ? 'border-accent bg-accent/5 text-accent'
                  : 'border-gray-200 hover:border-accent/50 text-primary'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  answers[currentIndex] === 1 ? 'bg-accent text-white' : 'bg-gray-100 text-secondary'
                }`}>B</span>
                <span className="font-medium">{questions[currentIndex]?.optionB}</span>
              </div>
            </button>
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
          >
            <span>{submitting ? '提交中...' : '提交测试'}</span>
            <ArrowRight size={18} />
          </button>
        ) : (
          <button
            onClick={() => setCurrentIndex(currentIndex + 1)}
            disabled={answers[currentIndex] === null}
            className="inline-flex items-center space-x-1 text-accent hover:text-accent/80 disabled:opacity-30 transition-colors"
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
              i === currentIndex ? 'bg-accent scale-125' :
              answers[i] !== null ? 'bg-accent/40' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default MBTITest;
