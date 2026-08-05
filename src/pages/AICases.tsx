import React, { useState } from 'react';

// AI案例库 - 展示用AI解决实际问题的工作流
// 这些案例是平台运营内容，用静态数据展示

const aiCases = [
  {
    id: '1',
    title: '用AI整理会议纪要',
    description: '把录音转文字后丢给AI，自动生成结构化纪要和待办事项',
    category: '工作',
    result: '节省80%整理时间，待办事项零遗漏',
    steps: ['录音转文字', '粘贴给AI', '要求结构化输出', '导出为文档'],
  },
  {
    id: '2',
    title: 'AI辅助写周报',
    description: '把一周做的事情列出来，让AI帮你写成专业周报',
    category: '工作',
    result: '从30分钟缩短到5分钟，内容更专业',
    steps: ['列出本周工作', '粘贴给AI', '指定格式要求', '微调后发送'],
  },
  {
    id: '3',
    title: '用AI学一门新技术',
    description: '把官方文档丢给AI，让它用通俗语言解释核心概念',
    category: '学习',
    result: '理解速度提升3倍，遇到不懂的随时追问',
    steps: ['准备学习资料', '让AI总结核心概念', '追问不懂的点', '让AI出测试题'],
  },
  {
    id: '4',
    title: 'AI帮你做竞品分析',
    description: '把竞品信息喂给AI，自动生成对比表格和洞察',
    category: '创业',
    result: '从手动整理到AI自动生成，效率提升10倍',
    steps: ['收集竞品信息', '整理成结构化数据', '让AI分析优劣势', '输出战略建议'],
  },
  {
    id: '5',
    title: '用AI规划旅行路线',
    description: '告诉AI你的偏好和时间，自动生成详细行程',
    category: '生活',
    result: '从花几天做攻略到5分钟搞定',
    steps: ['输入目的地和时间', '说明偏好和预算', 'AI生成行程', '微调后出发'],
  },
  {
    id: '6',
    title: 'AI辅助写代码',
    description: '描述需求让AI写初稿，你负责review和优化',
    category: '工作',
    result: '开发效率提升2-3倍， boilerplate 代码不用手写了',
    steps: ['描述需求', 'AI生成代码', 'Review和优化', '测试和部署'],
  },
  {
    id: '7',
    title: '用AI写邮件',
    description: '把要点告诉AI，自动生成得体专业的邮件',
    category: '工作',
    result: '从纠结措辞到一键生成，每天省15分钟',
    steps: ['列出邮件要点', '指定语气和风格', 'AI生成初稿', '确认后发送'],
  },
  {
    id: '8',
    title: 'AI帮你读书',
    description: '把电子书喂给AI，快速提取核心观点和自己想问的问题',
    category: '学习',
    result: '从读完一本书到30分钟掌握核心内容',
    steps: ['上传电子书', '让AI总结核心观点', '追问感兴趣的部分', '生成读书笔记'],
  },
  {
    id: '9',
    title: '用AI做PPT大纲',
    description: '描述演讲主题和受众，AI帮你生成完整PPT结构和内容',
    category: '工作',
    result: '从空白页到完整大纲只需10分钟',
    steps: ['描述主题和受众', 'AI生成大纲', '逐页补充内容', '设计美化'],
  },
];

const categories = ['全部', '工作', '学习', '创业', '生活', '情感', '创作'];

const categoryIcons: Record<string, string> = {
  '工作': '💼',
  '学习': '📚',
  '创业': '🚀',
  '生活': '🏠',
  '情感': '💝',
  '创作': '✍️',
};

const categoryColors: Record<string, string> = {
  '工作': 'bg-blue-100 text-blue-700 border-blue-200',
  '学习': 'bg-cyan-100 text-cyan-700 border-cyan-200',
  '创业': 'bg-amber-100 text-amber-700 border-amber-200',
  '生活': 'bg-green-100 text-green-700 border-green-200',
  '情感': 'bg-pink-100 text-pink-700 border-pink-200',
  '创作': 'bg-purple-100 text-purple-700 border-purple-200',
};

export default function AICases() {
  const [activeCategory, setActiveCategory] = useState('全部');

  const filteredCases = aiCases.filter(
    (c) => activeCategory === '全部' || c.category === activeCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI案例库</h1>
        <p className="text-gray-600">看看别人如何用AI解决实际问题，你也可以试试</p>
      </div>

      <div className="mb-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === cat
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {cat !== '全部' && <span className="mr-1">{categoryIcons[cat]}</span>}
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCases.map((caseItem) => {
          const colorClass = categoryColors[caseItem.category] || 'bg-gray-100 text-gray-700 border-gray-200';
          return (
            <div
              key={caseItem.id}
              className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs px-3 py-1 rounded-full font-medium border ${colorClass}`}>
                  {categoryIcons[caseItem.category]} {caseItem.category}
                </span>
                <span className="text-xs text-gray-400">{caseItem.steps.length} 个步骤</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{caseItem.title}</h3>
              <p className="text-sm text-gray-600 mb-4 flex-1">{caseItem.description}</p>
              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="text-xs text-gray-500 mb-1 font-medium">✨ 成果</div>
                <p className="text-sm text-gray-700">{caseItem.result}</p>
              </div>
              <button className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity text-sm">
                我也试试 →
              </button>
            </div>
          );
        })}
      </div>

      {filteredCases.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">暂无该分类的案例</p>
          <p className="text-sm mt-2">敬请期待更多内容</p>
        </div>
      )}
    </div>
  );
}
