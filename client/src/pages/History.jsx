import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import { Brain, Heart, ChevronDown, ChevronUp, Clock, Inbox } from 'lucide-react';

const History = () => {
  const { user } = useAuth();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const [mbtiRes, depressionRes] = await Promise.all([
          api.get('/mbti/history'),
          api.get('/depression/history'),
        ]);

        const mbtiHistory = (mbtiRes.data.results || []).map(r => ({
          ...r,
          type: 'mbti',
          date: new Date(r.createdAt),
        }));

        const depressionHistory = (depressionRes.data.results || []).map(r => ({
          ...r,
          type: 'depression',
          date: new Date(r.createdAt),
        }));

        // 合并并按日期排序
        const combined = [...mbtiHistory, ...depressionHistory].sort(
          (a, b) => b.date - a.date
        );

        setResults(combined);
      } catch (err) {
        console.error('获取历史记录失败:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchHistory();
  }, [user]);

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent/20 border-t-accent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-secondary">加载历史记录...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-primary mb-2">测试历史</h1>
      <p className="text-secondary mb-8">查看你所有的测试记录和结果</p>

      {results.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Inbox className="text-gray-300" size={40} />
          </div>
          <h2 className="text-xl font-semibold text-primary mb-2">暂无测试记录</h2>
          <p className="text-secondary">完成你的第一次心理测试吧</p>
        </div>
      ) : (
        <div className="space-y-4">
          {results.map((result) => {
            const isExpanded = expandedId === result.id;
            return (
              <div key={result.id} className="card">
                <button
                  onClick={() => setExpandedId(isExpanded ? null : result.id)}
                  className="w-full flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      result.type === 'mbti' ? 'bg-mbti/10' : 'bg-blue-50'
                    }`}>
                      {result.type === 'mbti' ? (
                        <Brain className="text-mbti" size={24} />
                      ) : (
                        <Heart className="text-blue-500" size={24} />
                      )}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-primary">
                          {result.type === 'mbti' ? 'MBTI 测试' : '抑郁自评'}
                        </h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          result.type === 'mbti'
                            ? 'bg-mbti/10 text-mbti'
                            : 'bg-blue-50 text-blue-500'
                        }`}>
                          {result.type === 'mbti' ? result.result : result.severity.label}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-secondary mt-1">
                        <Clock size={12} />
                        <span>{formatDate(result.date)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`text-lg font-bold ${
                      result.type === 'mbti' ? 'text-mbti' : ''
                    }`} style={result.type === 'depression' ? { color: result.severity.color } : {}}>
                      {result.type === 'mbti' ? result.result : `${result.totalScore}/27`}
                    </span>
                    {isExpanded ? <ChevronUp size={18} className="text-secondary" /> : <ChevronDown size={18} className="text-secondary" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    {result.type === 'mbti' && result.typeInfo && (
                      <div className="space-y-3">
                        <p className="text-secondary text-sm">{result.typeInfo.description}</p>
                        <div>
                          <p className="text-sm font-medium text-primary mb-2">维度得分</p>
                          <div className="grid grid-cols-4 gap-2">
                            <div className="bg-gray-50 rounded-lg p-2 text-center">
                              <p className="text-xs text-secondary">E/I</p>
                              <p className="font-bold text-primary">{result.scores.E}/{result.scores.I}</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-2 text-center">
                              <p className="text-xs text-secondary">S/N</p>
                              <p className="font-bold text-primary">{result.scores.S}/{result.scores.N}</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-2 text-center">
                              <p className="text-xs text-secondary">T/F</p>
                              <p className="font-bold text-primary">{result.scores.T}/{result.scores.F}</p>
                            </div>
                            <div className="bg-gray-50 rounded-lg p-2 text-center">
                              <p className="text-xs text-secondary">J/P</p>
                              <p className="font-bold text-primary">{result.scores.J}/{result.scores.P}</p>
                            </div>
                          </div>
                        </div>
                        {result.typeInfo.career && (
                          <div>
                            <p className="text-sm font-medium text-primary mb-1">适合职业</p>
                            <div className="flex flex-wrap gap-1">
                              {result.typeInfo.career.map((c, i) => (
                                <span key={i} className="text-xs px-2 py-1 bg-accent/10 text-accent rounded-full">{c}</span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    {result.type === 'depression' && (
                      <div className="space-y-3">
                        <p className="text-secondary text-sm">{result.severity.description}</p>
                        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${(result.totalScore / 27) * 100}%`, backgroundColor: result.severity.color }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default History;
