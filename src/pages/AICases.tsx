import React, { useState } from 'react';
import { aiCases } from '../data/mockData';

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

const AICases: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('全部');

  const filteredCases = aiCases.filter(
    (c) => activeCategory === '全部' || c.category === activeCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI案例库</h1>
        <p className="text-gray-600">看看别人如何用AI解决实际问题，你也可以试试</p>
      </div>

      {/* Category Tabs */}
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

      {/* Cases Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCases.map((caseItem) => {
          const colorClass = categoryColors[caseItem.category] || 'bg-gray-100 text-gray-700 border-gray-200';

          return (
            <div
              key={caseItem.id}
              className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col"
            >
              {/* Category Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs px-3 py-1 rounded-full font-medium border ${colorClass}`}>
                  {categoryIcons[caseItem.category]} {caseItem.category}
                </span>
                <span className="text-xs text-gray-400">{caseItem.steps.length} 个步骤</span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{caseItem.title}</h3>

              {/* Description */}
              <p className="text-sm text-gray-600 mb-4 flex-1">{caseItem.description}</p>

              {/* Result Preview */}
              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="text-xs text-gray-500 mb-1 font-medium">✨ 成果</div>
                <p className="text-sm text-gray-700">{caseItem.result}</p>
              </div>

              {/* Action Button */}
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
};

export default AICases;
