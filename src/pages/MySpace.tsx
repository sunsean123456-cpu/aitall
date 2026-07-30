import React, { useState } from 'react';

const TABS = ['我的故事', '收藏', '点赞', 'AI实验'] as const;
type Tab = (typeof TABS)[number];

interface StoryItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  likes: number;
  tags: string[];
}

const MY_STORIES: StoryItem[] = [
  { id: 1, title: '第一次用AI帮我写代码', summary: '从零开始，用ChatGPT完成了一个小工具的开发…', date: '2026-07-28', likes: 42, tags: ['编程', '入门'] },
  { id: 2, title: 'AI帮我整理了100页读书笔记', summary: '把散乱的笔记结构化，AI的理解力超出预期…', date: '2026-07-20', likes: 87, tags: ['学习', '效率'] },
  { id: 3, title: '和AI讨论哲学问题', summary: '关于意识、自由意志的对话，AI给出了意想不到的视角…', date: '2026-07-15', likes: 156, tags: ['哲学', '深度对话'] },
];

const FAVORITES: StoryItem[] = [
  { id: 10, title: 'AI如何改变教育', summary: '一位教师的AI课堂实验记录…', date: '2026-07-25', likes: 230, tags: ['教育'] },
  { id: 11, title: '用AI做了一首音乐', summary: 'Suno + ChatGPT的创作流程分享…', date: '2026-07-18', likes: 189, tags: ['音乐', '创作'] },
];

const LIKED: StoryItem[] = [
  { id: 20, title: 'AI辅助医疗诊断的边界', summary: '作为医生，我如何看待AI在诊断中的角色…', date: '2026-07-22', likes: 345, tags: ['医疗'] },
];

const EXPERIMENTS: StoryItem[] = [
  { id: 30, title: 'GPT-4 vs Claude 对比实验', summary: '同一任务，两个模型的不同表现…', date: '2026-07-26', likes: 78, tags: ['测评'] },
];

const TAB_DATA: Record<Tab, StoryItem[]> = {
  '我的故事': MY_STORIES,
  '收藏': FAVORITES,
  '点赞': LIKED,
  'AI实验': EXPERIMENTS,
};

export default function MySpace() {
  const [activeTab, setActiveTab] = useState<Tab>('我的故事');

  const stats = { stories: MY_STORIES.length, favorites: FAVORITES.length, likes: 128 };
  const currentLevel = 'AI实践者';
  const nextLevel = 'AI创造者';
  const progress = 65;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Profile Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-4xl">
              🧑‍💻
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-gray-900">孙原</h1>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                  {currentLevel}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-6 text-sm text-gray-500">
                <span><strong className="text-gray-900">{stats.stories}</strong> 故事</span>
                <span><strong className="text-gray-900">{stats.favorites}</strong> 收藏</span>
                <span><strong className="text-gray-900">{stats.likes}</strong> 点赞</span>
              </div>
            </div>
            <button className="px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors">
              编辑资料
            </button>
          </div>

          {/* Level Progress */}
          <div className="mt-6 bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">当前等级</span>
              <span className="font-medium text-gray-700">
                {currentLevel} → {nextLevel}
              </span>
            </div>
            <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-gray-400">再发布 {Math.ceil((100 - progress) / 10)} 个故事即可升级</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex items-center justify-between border-b border-gray-100">
          <div className="flex gap-1">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab
                    ? 'border-gray-900 text-gray-900'
                    : 'border-transparent text-gray-400 hover:text-gray-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button className="my-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors">
            + 发布新故事
          </button>
        </div>

        {/* Content Grid */}
        <div className="py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TAB_DATA[activeTab].map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
              >
                <h3 className="font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">{item.summary}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {item.tags.map((tag) => (
                      <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-500 text-xs rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>
                <div className="mt-3 text-xs text-gray-400">❤️ {item.likes}</div>
              </div>
            ))}
          </div>

          {TAB_DATA[activeTab].length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p>暂无内容</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
