const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const DepressionResult = require('../models/DepressionResult');
const { getDBStatus } = require('../config/db');

// PHQ-9 抑郁症筛查量表题目
const questions = [
  { id: 1, text: '做事时提不起劲或没有兴趣', category: '兴趣减退' },
  { id: 2, text: '感到心情低落、沮丧或绝望', category: '情绪低落' },
  { id: 3, text: '入睡困难、睡不安稳或睡眠过多', category: '睡眠问题' },
  { id: 4, text: '感觉疲倦或没有活力', category: '精力不足' },
  { id: 5, text: '食欲不振或吃太多', category: '食欲变化' },
  { id: 6, text: '觉得自己很糟，或觉得自己很失败，或让自己和家人失望', category: '自我评价低' },
  { id: 7, text: '对事物专注有困难，例如看报纸或看电视', category: '注意力困难' },
  { id: 8, text: '动作或说话速度缓慢到别人可以觉察，或正好相反，Loss躁动不安', category: '精神运动' },
  { id: 9, text: '有不如死掉或用某种方式伤害自己的念头', category: '自伤念头' },
];

// 选项说明
const options = [
  { value: 0, text: '完全没有', description: '在过去的两周内，完全没有这种情况' },
  { value: 1, text: '有几天', description: '在过去的两周内，有1-2天有这种情况' },
  { value: 2, text: '超过一半的时间', description: '在过去的两周内，有一半以上的天数有这种情况' },
  { value: 3, text: '几乎每天', description: '在过去的两周内，几乎每天都有这种情况' },
];

// 严重程度评估
function getSeverity(score) {
  if (score <= 4) return { level: 'none', label: '无抑郁症状', color: '#27ae60', description: '您的得分表明目前没有明显的抑郁症状。请继续保持良好的生活习惯和积极的心态。' };
  if (score <= 9) return { level: 'mild', label: '轻度抑郁', color: '#f39c12', description: '您的得分表明可能有轻度的抑郁倾向。建议关注自己的情绪变化，适当调整生活方式，保持社交活动。' };
  if (score <= 14) return { level: 'moderate', label: '中度抑郁', color: '#e67e22', description: '您的得分表明可能有中度的抑郁症状。建议寻求专业心理咨询师的帮助，进行进一步的评估和指导。' };
  if (score <= 19) return { level: 'moderately-severe', label: '中重度抑郁', color: '#e74c3c', description: '您的得分表明可能有中重度的抑郁症状。强烈建议尽快寻求专业心理医生或精神科医生的帮助。' };
  return { level: 'severe', label: '重度抑郁', color: '#c0392b', description: '您的得分表明可能有严重的抑郁症状。请立即寻求专业精神科医生的帮助，这是非常重要的。' };
}

// 获取题目
router.get('/questions', (req, res) => {
  res.json({
    questions,
    options,
    totalQuestions: questions.length,
    title: 'PHQ-9 患者健康问卷',
    description: 'PHQ-9 是国际通用的抑郁症筛查工具，由9个问题组成。在过去两周内，您有多常受以下问题困扰？'
  });
});

// 提交测试结果
router.post('/submit', auth, async (req, res) => {
  try {
    if (!getDBStatus()) return res.status(503).json({ message: '数据库未连接，无法保存结果' });

    const { answers } = req.body;
    if (!answers || !Array.isArray(answers) || answers.length !== questions.length) {
      return res.status(400).json({ message: '答案格式不正确' });
    }

    // 验证答案值
    for (const answer of answers) {
      if (![0, 1, 2, 3].includes(answer)) {
        return res.status(400).json({ message: '每个问题的答案必须是 0-3 之间的整数' });
      }
    }

    const totalScore = answers.reduce((sum, a) => sum + a, 0);
    const severity = getSeverity(totalScore);

    const depressionResult = new DepressionResult({
      userId: req.user._id,
      answers,
      totalScore,
      severity: severity.level
    });

    await depressionResult.save();

    res.json({
      totalScore,
      severity,
      id: depressionResult._id,
      createdAt: depressionResult.createdAt
    });
  } catch (error) {
    res.status(500).json({ message: '提交失败', error: error.message });
  }
});

// 获取历史记录
router.get('/history', auth, async (req, res) => {
  try {
    if (!getDBStatus()) return res.status(503).json({ message: '数据库未连接' });

    const results = await DepressionResult.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    const formatted = results.map(r => ({
      id: r._id,
      totalScore: r.totalScore,
      severity: getSeverity(r.totalScore),
      createdAt: r.createdAt
    }));

    res.json({ results: formatted });
  } catch (error) {
    res.status(500).json({ message: '获取历史记录失败', error: error.message });
  }
});

module.exports = router;
