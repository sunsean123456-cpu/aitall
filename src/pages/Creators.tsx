import React, { useState } from 'react';

interface Creator {
  id: number;
  name: string;
  avatar: string;
  level: 'AI探索者' | 'AI实践者' | 'AI创造者';
  bio: string;
  followers: number;
  storiesCount: number;
}

const MOCK_CREATORS: Creator[] = [
  { id: 1, name: '林小智', avatar: '🧑‍💻', level: 'AI创造者', bio: '用AI重新定义了产品设计流程，分享AI与创意结合的实践经验。', followers: 2340, storiesCount: 18 },
  { id: 2, name: '张明远', avatar: '👨‍🔬', level: 'AI实践者', bio: '数据科学家，探索AI在科研中的落地应用。', followers: 1856, storiesCount: 12 },
  { id: 3, name: '王思雨', avatar: '👩‍🎨', level: 'AI探索者', bio: '设计师，正在学习如何用AI辅助创作。', followers: 890, storiesCount: 5 },
  { id: 4, name: '李浩然', avatar: '👨‍💼', level: 'AI实践者', bio: '产品经理，用AI优化用户体验的探索者。', followers: 1520, storiesCount: 9 },
  { id: 5, name: '赵雪晴', avatar: '👩‍🏫', level: 'AI创造者', bio: '教育工作者，将AI融入课堂教学的先行者。', followers: 3100, storiesCount: 22 },
  { id: 6, name: '陈宇飞', avatar: '🧑‍🚀', level: 'AI探索者', bio: '独立开发者，正在构建AI驱动的个人工具。', followers: 670, storiesCount: 3 },
  { id: 7, name: '黄小梅', avatar: '👩‍💻', level: 'AI实践者', bio: '全栈工程师，热爱探索AI编程助手的可能性。', followers: 1230, storiesCount: 8 },
  { id: 8, name: '吴天宇', avatar: '👨‍🎓', level: 'AI探索者', bio: '计算机专业学生，记录AI学习的每一步。', followers: 450, storiesCount: 2 },
  { id: 9, name: '周静', avatar: '👩‍⚕️', level: 'AI创造者', bio: '医疗从业者，推动AI在健康管理中的应用。', followers: 2780, storiesCount: 15 },
];

const LEVELS = ['全部', 'AI探索者', 'AI实践者', 'AI创造者'] as const;

const LEVEL_COLORS: Record<string, string> = {
  'AI探索者': 'bg-blue-100 text-blue-700',
  'AI实践者': 'bg-purple-100 text-purple-700',
  'AI创造者': 'bg-amber-100 text-amber-700',
};

export default function Creators() {
  const [activeLevel, setActiveLevel] = useState<string>('全部');

  const filtered = activeLevel === '全部'
    ? MOCK_CREATORS
    : MOCK_CREATORS.filter((c) => c.level === activeLevel);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900">创作者</h1>
          <p className="mt-2 text-gray-500">发现 inspiring 的AI探索者，关注他们的故事</p>

          {/* Level Filter */}
          <div className="mt-6 flex gap-2 flex-wrap">
            {LEVELS.map((level) => (
              <button
                key={level}
                onClick={() => setActiveLevel(level)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeLevel === level
                    ? 'bg-gray-900 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Creator Grid */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((creator) => (
            <div
              key={creator.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl w-14 h-14 flex items-center justify-center bg-gray-50 rounded-full shrink-0">
                  {creator.avatar}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900 truncate">{creator.name}</h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${LEVEL_COLORS[creator.level]}`}>
                      {creator.level}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500 line-clamp-2">{creator.bio}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-6 text-sm text-gray-400">
                <span>{creator.followers.toLocaleString()} 关注者</span>
                <span>{creator.storiesCount} 个故事</span>
              </div>

              <button className="mt-4 w-full py-2 text-sm font-medium text-gray-700 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                关注
              </button>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">暂无该等级的创作者</p>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="max-w-5xl mx-auto px-4 pb-16">
        <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold">成为创作者</h2>
          <p className="mt-2 text-gray-300">分享你的AI共鸣故事，启发更多人</p>
          <button className="mt-6 px-8 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors">
            申请成为创作者
          </button>
        </div>
      </div>
    </div>
  );
}
