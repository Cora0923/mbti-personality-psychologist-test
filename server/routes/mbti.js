const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const MBTIResult = require('../models/MBTIResult');
const { getDBStatus } = require('../config/db');

const questions = [
  // E/I 维度 (1-7)
  { id: 1, dimension: 'EI', text: '在聚会中，你通常会？', optionA: '主动与许多人交谈，享受热闹的氛围', optionB: '与少数熟悉的人深入交谈，感到更自在' },
  { id: 2, dimension: 'EI', text: '周末你更喜欢？', optionA: '出去参加社交活动或聚会', optionB: '在家看书、看电影或独处' },
  { id: 3, dimension: 'EI', text: '在工作中，你更倾向于？', optionA: '在团队中协作，与他人讨论想法', optionB: '独立完成任务，安静地思考' },
  { id: 4, dimension: 'EI', text: '当你感到疲惫时，你会？', optionA: '找朋友聊天或参加活动来恢复精力', optionB: '独处一段时间来充电恢复' },
  { id: 5, dimension: 'EI', text: '面对新环境，你通常？', optionA: '很快适应并主动结交新朋友', optionB: '需要一些时间观察，慢慢融入' },
  { id: 6, dimension: 'EI', text: '你的朋友圈通常是？', optionA: '广泛，有很多朋友和熟人', optionB: '较小但很紧密，只有几个知心好友' },
  { id: 7, dimension: 'EI', text: '你获取能量的方式是？', optionA: '与人互动、参加社交活动', optionB: '独处、沉思和自我反思' },

  // S/N 维度 (8-14)
  { id: 8, dimension: 'SN', text: '你更关注？', optionA: '具体的事实和细节', optionB: '整体的概念和可能性' },
  { id: 9, dimension: 'SN', text: '在学习新事物时，你更喜欢？', optionA: '按步骤跟随已证明的方法', optionB: '先理解大图再探索新方法' },
  { id: 10, dimension: 'SN', text: '你更信赖哪种信息？', optionA: '亲身经验和可观察的事实', optionB: '直觉和灵感' },
  { id: 11, dimension: 'SN', text: '描述一件事情时，你倾向于？', optionA: '精确地描述具体细节', optionB: '使用比喻和隐喻来传达感觉' },
  { id: 12, dimension: 'SN', text: '你对未来的态度是？', optionA: '关注当下和近期目标', optionB: '经常想象未来的各种可能性' },
  { id: 13, dimension: 'SN', text: '解决问题时，你更依赖？', optionA: '过往经验和已验证的方法', optionB: '创新的思路和新的解决方案' },
  { id: 14, dimension: 'SN', text: '你更欣赏哪种人？', optionA: '脚踏实地的实用主义者', optionB: '充满想象力的理想主义者' },

  // T/F 维度 (15-21)
  { id: 15, dimension: 'TF', text: '做决定时，你更倾向于？', optionA: '基于逻辑分析和客观事实', optionB: '基于个人价值观和对他人的影响' },
  { id: 16, dimension: 'TF', text: '当朋友向你倾诉烦恼时，你会？', optionA: '帮他们分析问题并提供解决方案', optionB: '先给予情感支持和理解' },
  { id: 17, dimension: 'TF', text: '你认为更重要的是？', optionA: '公平和一致性', optionB: '和谐与体谅' },
  { id: 18, dimension: 'TF', text: '在工作中受到批评时，你会？', optionA: '客观地评估批评的合理性', optionB: '先感到受伤，然后慢慢消化' },
  { id: 19, dimension: 'TF', text: '在争论中，你更看重？', optionA: '找出正确的答案', optionB: '维护各方的感情和关系' },
  { id: 20, dimension: 'TF', text: '你评价别人的标准是？', optionA: '他们的能力和成就', optionB: '他们的品格和为人' },
  { id: 21, dimension: 'TF', text: '面对艰难的选择，你更依赖？', optionA: '理性的思考和分析', optionB: '内心的感受和直觉' },

  // J/P 维度 (22-28)
  { id: 22, dimension: 'JP', text: '你更喜欢怎样的生活？', optionA: '有计划、有秩序、井井有条', optionB: '灵活随性、随机应变' },
  { id: 23, dimension: 'JP', text: '面对截止日期，你通常？', optionA: '提前完成任务，避免最后赶工', optionB: '在截止日期前的压力中完成' },
  { id: 24, dimension: 'JP', text: '旅行时，你更喜欢？', optionA: '事先做好详细的行程规划', optionB: '到了目的地再随机探索' },
  { id: 25, dimension: 'JP', text: '你的工作空间通常是？', optionA: '整洁有序，东西放在固定位置', optionB: '看起来有些混乱，但你总能找到东西' },
  { id: 26, dimension: 'JP', text: '做决定时，你倾向于？', optionA: '快速做出决定并执行', optionB: '保持开放选项，等待更多信息' },
  { id: 27, dimension: 'JP', text: '你对规则的态度是？', optionA: '遵守规则很重要，它们有其存在的理由', optionB: '规则是灵活的，特殊情况可以变通' },
  { id: 28, dimension: 'JP', text: '完成项目时，你更喜欢？', optionA: '按计划逐步推进，有明确的时间表', optionB: '以自己的节奏工作，灵活调整' },
];

const mbtiTypes = {
  ISTJ: {
    name: '检查者',
    description: '可靠、负责任，注重传统和秩序。你是天生的组织者，做事有条不紊，值得信赖。',
    career: ['会计', '审计师', '项目经理', '系统管理员', '法律合规专员'],
    relationship: '在感情中忠诚可靠，虽然不善于表达浪漫，但会用实际行动表达爱意。'
  },
  ISFJ: {
    name: '保护者',
    description: '温暖、体贴，默默关心身边的人。你乐于助人，注重细节，是团队中最可靠的支持者。',
    career: ['护士', '教师', '社会工作者', '人力资源专员', '图书馆员'],
    relationship: '温柔体贴的伴侣，善于记住对方的需求和喜好，愿意为爱的人付出很多。'
  },
  INFJ: {
    name: '提倡者',
    description: '富有洞察力和同理心，追求有意义的生活方式。你有深远的理想和强烈的价值感。',
    career: ['心理咨询师', '作家', '非营利组织管理', '教授', '设计师'],
    relationship: '深情且复杂的伴侣，追求灵魂层面的深层连接，对关系非常投入和忠诚。'
  },
  INTJ: {
    name: '建筑师',
    description: '战略思想家，善于制定长远计划。你独立自主，追求知识和能力上的卓越。',
    career: ['科学家', '战略顾问', '软件架构师', '投资分析师', '大学教授'],
    relationship: '在关系中追求智力上的匹配，虽然外表冷静，但对选择的人会深深投入。'
  },
  ISTP: {
    name: '鉴赏家',
    description: '灵活、务实，善于解决实际问题。你喜欢动手探索，对机械和工具有天生的直觉。',
    career: ['工程师', '技术专家', '飞行员', '消防员', '外科医生'],
    relationship: '独立但忠诚的伴侣，喜欢用行动而非言语表达感情，尊重彼此的个人空间。'
  },
  ISFP: {
    name: '探险家',
    description: '温和、敏感，热爱美和自然。你活在当下，用行动表达价值观，有强烈的个人审美。',
    career: ['艺术家', '音乐家', '摄影师', '室内设计师', '厨师'],
    relationship: '温柔浪漫的伴侣，注重感官体验，善于创造温馨和谐的生活氛围。'
  },
  INFP: {
    name: '调停者',
    description: '理想主义者，内心充满对美好世界的向往。你富有创造力，追求真实和深层意义。',
    career: ['作家', '心理咨询师', '艺术家', '社会活动家', '人文学者'],
    relationship: '浪漫而深情的伴侣，追求灵魂深处的共鸣，愿意为爱情做出巨大牺牲。'
  },
  INTP: {
    name: '逻辑学家',
    description: '创新型思考者，对知识和理论充满好奇。你善于发现逻辑模式，喜欢分析和解构问题。',
    career: ['程序员', '数学家', '哲学家', '数据科学家', '研究员'],
    relationship: '思想丰富但表达含蓄的伴侣，需要一个能跟上你思维节奏的人来分享内心世界。'
  },
  ESTP: {
    name: '企业家',
    description: '精力充沛、行动导向，善于把握机会。你喜欢冒险和挑战，活在当下。',
    career: ['销售经理', '企业家', '运动员', '急救人员', '营销总监'],
    relationship: '充满魅力和活力的伴侣，喜欢一起尝试新事物，用实际的方式表达关爱。'
  },
  ESFP: {
    name: '表演者',
    description: '开朗、热情，是天生的焦点人物。你享受生活，善于感染周围的人。',
    career: ['演员', '活动策划', '旅游博主', '公关专员', '娱乐行业'],
    relationship: '有趣且慷慨的伴侣，善于制造惊喜和欢乐，让关系始终保持新鲜感。'
  },
  ENFP: {
    name: '竞选者',
    description: '热情洋溢、充满创造力，善于发现可能性。你对人和想法都充满热情。',
    career: ['记者', '创意总监', '心理咨询师', '创业者', '培训师'],
    relationship: '充满激情和想象力的伴侣，善于创造浪漫时刻，追求深层的情感和精神连接。'
  },
  ENTP: {
    name: '辩论家',
    description: '聪明好奇，善于从不同角度看问题。你喜欢智力挑战，不害怕与众不同。',
    career: ['律师', '创业者', '发明家', '管理顾问', '风险投资家'],
    relationship: '机智有趣的伴侣，喜欢在对话中碰撞思想火花，需要一个能跟上你节奏的人。'
  },
  ESTJ: {
    name: '总经理',
    description: '组织能力强，注重效率和传统。你是天生的领导者，善于管理和协调。',
    career: ['项目经理', '法官', '财务经理', '学校管理者', '军事指挥官'],
    relationship: '负责任且可靠的伴侣，会认真经营关系，用实际行动照顾家庭和爱人。'
  },
  ESFJ: {
    name: '执政官',
    description: '关心他人，注重和谐的人际关系。你善于照顾他人感受，是社交中的粘合剂。',
    career: ['护士长', '教师', '人力资源经理', '社区管理者', '客户经理'],
    relationship: '体贴入微的伴侣，记得每一个重要的纪念日，善于营造温馨的家庭氛围。'
  },
  ENFJ: {
    name: '主人公',
    description: '天生的领袖和导师，善于激励他人。你有强大的感召力和同理心。',
    career: ['教育家', '培训师', '人力资源总监', '非营利组织CEO', '心理咨询师'],
    relationship: '充满关怀和领导力的伴侣，会积极支持对方的成长，追求共同进步的关系。'
  },
  ENTJ: {
    name: '指挥官',
    description: '果断自信，善于制定战略和实现目标。你有强大的执行力和领导才能。',
    career: ['CEO', '律师', '管理顾问', '企业家', '政治家'],
    relationship: '强大而有保护欲的伴侣，会帮助对方成长，寻找能与你并肩作战的人。'
  }
};

// 计算MBTI类型
function calculateMBTI(answers) {
  const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

  questions.forEach((q, index) => {
    const answer = answers[index]; // 0 = A, 1 = B
    if (q.dimension === 'EI') {
      if (answer === 0) scores.E++; else scores.I++;
    } else if (q.dimension === 'SN') {
      if (answer === 0) scores.S++; else scores.N++;
    } else if (q.dimension === 'TF') {
      if (answer === 0) scores.T++; else scores.F++;
    } else if (q.dimension === 'JP') {
      if (answer === 0) scores.J++; else scores.P++;
    }
  });

  const result = [
    scores.E >= scores.I ? 'E' : 'I',
    scores.S >= scores.N ? 'S' : 'N',
    scores.T >= scores.F ? 'T' : 'F',
    scores.J >= scores.P ? 'J' : 'P'
  ].join('');

  return { result, scores, typeInfo: mbtiTypes[result] };
}

// 获取题目
router.get('/questions', (req, res) => {
  const simplifiedQuestions = questions.map(q => ({
    id: q.id,
    dimension: q.dimension,
    text: q.text,
    optionA: q.optionA,
    optionB: q.optionB
  }));
  res.json({ questions: simplifiedQuestions, totalQuestions: questions.length });
});

// 提交测试结果
router.post('/submit', auth, async (req, res) => {
  try {
    if (!getDBStatus()) return res.status(503).json({ message: '数据库未连接，无法保存结果' });

    const { answers } = req.body;
    if (!answers || !Array.isArray(answers) || answers.length !== questions.length) {
      return res.status(400).json({ message: '答案格式不正确' });
    }

    const { result, scores, typeInfo } = calculateMBTI(answers);

    const mbtiResult = new MBTIResult({
      userId: req.user._id,
      answers,
      result,
      scores
    });

    await mbtiResult.save();

    res.json({
      result,
      scores,
      typeInfo,
      id: mbtiResult._id,
      createdAt: mbtiResult.createdAt
    });
  } catch (error) {
    res.status(500).json({ message: '提交失败', error: error.message });
  }
});

// 获取历史记录
router.get('/history', auth, async (req, res) => {
  try {
    if (!getDBStatus()) return res.status(503).json({ message: '数据库未连接' });

    const results = await MBTIResult.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(20);

    const formatted = results.map(r => ({
      id: r._id,
      result: r.result,
      typeInfo: mbtiTypes[r.result],
      scores: r.scores,
      createdAt: r.createdAt
    }));

    res.json({ results: formatted });
  } catch (error) {
    res.status(500).json({ message: '获取历史记录失败', error: error.message });
  }
});

module.exports = router;
