import React from 'react';
import { Brain, Heart, Shield, BookOpen, AlertCircle } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-primary mb-3">关于心理测试平台</h1>
        <p className="text-secondary max-w-2xl mx-auto">
          我们致力于提供专业、科学的心理测评工具，帮助您更好地了解自己
        </p>
      </div>

      {/* MBTI Introduction */}
      <div className="card mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-mbti/10 rounded-xl flex items-center justify-center">
            <Brain className="text-mbti" size={24} />
          </div>
          <h2 className="text-xl font-bold text-primary">MBTI 性格测试</h2>
        </div>
        <div className="space-y-3 text-secondary text-sm leading-relaxed">
          <p>
            MBTI（Myers-Briggs Type Indicator）是基于瑞士心理学家荣格（Carl Jung）的心理类型理论发展而来的性格评估工具。
            它将人的性格分为16种类型，通过四个维度的组合来描述一个人的偏好和特征。
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-primary mb-2">四个维度</h3>
              <ul className="space-y-1">
                <li><span className="font-medium text-accent">E/I</span> - 外向 (Extraversion) vs 内向 (Introversion)</li>
                <li><span className="font-medium text-accent">S/N</span> - 感觉 (Sensing) vs 直觉 (Intuition)</li>
                <li><span className="font-medium text-accent">T/F</span> - 思考 (Thinking) vs 情感 (Feeling)</li>
                <li><span className="font-medium text-accent">J/P</span> - 判断 (Judging) vs 感知 (Perceiving)</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-primary mb-2">测试说明</h3>
              <ul className="space-y-1">
                <li>共 28 道精选题目</li>
                <li>每个维度 7 道题目</li>
                <li>预计完成时间 5-10 分钟</li>
                <li>选择最符合你的描述即可</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-secondary/60 mt-3">
            注意：MBTI 测试仅供自我了解和娱乐参考，不应作为招聘、教育或其他重要决策的唯一依据。
          </p>
        </div>
      </div>

      {/* PHQ-9 Introduction */}
      <div className="card mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
            <Heart className="text-blue-500" size={24} />
          </div>
          <h2 className="text-xl font-bold text-primary">PHQ-9 抑郁症筛查量表</h2>
        </div>
        <div className="space-y-3 text-secondary text-sm leading-relaxed">
          <p>
            PHQ-9（Patient Health Questionnaire-9）是世界卫生组织推荐的国际通用的抑郁症状筛查工具，
            由 Robert Spitzer 等人于 1999 年开发。它基于 DSM-IV 的抑郁诊断标准，被广泛应用于临床和科研领域。
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-primary mb-2">评分标准</h3>
              <ul className="space-y-1">
                <li><span className="text-green-500">0-4分</span> - 无抑郁症状</li>
                <li><span className="text-yellow-500">5-9分</span> - 轻度抑郁</li>
                <li><span className="text-orange-500">10-14分</span> - 中度抑郁</li>
                <li><span className="text-red-500">15-19分</span> - 中重度抑郁</li>
                <li><span className="text-red-700">20-27分</span> - 重度抑郁</li>
              </ul>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-primary mb-2">测试说明</h3>
              <ul className="space-y-1">
                <li>共 9 道问题</li>
                <li>基于过去两周的实际感受</li>
                <li>预计完成时间 3-5 分钟</li>
                <li>每个问题 0-3 分</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-secondary/60 mt-3">
            PHQ-9 是筛查工具而非诊断工具。如果您的得分显示有抑郁倾向，请及时寻求专业心理医生的帮助。
          </p>
        </div>
      </div>

      {/* Privacy Policy */}
      <div className="card mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
            <Shield className="text-accent" size={24} />
          </div>
          <h2 className="text-xl font-bold text-primary">隐私政策</h2>
        </div>
        <div className="space-y-3 text-secondary text-sm leading-relaxed">
          <p>我们高度重视您的隐私和数据安全。以下是我们的隐私保护承诺：</p>
          <ul className="space-y-2 ml-4">
            <li className="flex items-start space-x-2">
              <span className="text-accent mt-1 flex-shrink-0">-</span>
              <span>您的所有测试数据都经过加密存储，仅您本人可以查看</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-accent mt-1 flex-shrink-0">-</span>
              <span>我们不会将您的个人信息或测试结果分享给任何第三方</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-accent mt-1 flex-shrink-0">-</span>
              <span>您随时可以要求删除您的所有数据</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-accent mt-1 flex-shrink-0">-</span>
              <span>密码使用 bcrypt 加密存储，确保账户安全</span>
            </li>
          </ul>
        </div>
      </div>

      {/* References */}
      <div className="card mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
            <BookOpen className="text-secondary" size={24} />
          </div>
          <h2 className="text-xl font-bold text-primary">参考来源</h2>
        </div>
        <div className="space-y-2 text-secondary text-sm">
          <p>Myers, I. B., & McCaulley, M. H. (1985). Manual: A Guide to the Development and Use of the Myers-Briggs Type Indicator.</p>
          <p>Kroenke, K., Spitzer, R. L., & Williams, J. B. (2001). The PHQ-9: validity of a brief depression severity measure. Journal of General Internal Medicine, 16(9), 606-613.</p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
        <div className="flex items-start space-x-3">
          <AlertCircle className="text-yellow-500 mt-0.5 flex-shrink-0" size={20} />
          <div>
            <h3 className="font-semibold text-yellow-800 mb-2">免责声明</h3>
            <p className="text-yellow-700 text-sm leading-relaxed">
              本平台提供的所有心理测试仅供自我了解、教育和娱乐参考之用，不构成任何形式的心理诊断、
              医疗建议或治疗方案。测试结果不应替代专业心理健康工作者的评估和建议。
              如果您正在经历心理健康方面的困扰，请及时寻求专业心理咨询师或精神科医生的帮助。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
