import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { posts as hotInsights, users } from '../data/mockData';

const sortTabs = ['24小时', '本周', '本月', '全部'];

const HotInsights: React.FC = () => {
  const [activeSort, setActiveSort] = useState('本周');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">热门洞察</h1>
        <p className="text-gray-600">发现社区中最受共鸣的思想碰撞</p>
      </div>

      {/* Sort Tabs */}
      <div className="mb-8 flex gap-2 border-b border-gray-200">
        {sortTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSort(tab)}
            className={`px-5 py-3 text-sm font-medium transition-colors relative ${
              activeSort === tab
                ? 'text-blue-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab}
            {activeSort === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t" />
            )}
          </button>
        ))}
      </div>

      {/* Ranked List */}
      <div className="space-y-4">
        {hotInsights.slice(0, 15).map((post, idx) => {
          const rank = idx + 1;
          const isTop3 = rank <= 3;
          const author = users.find((u) => u.id === post.authorId) || users[0];

          return (
            <Link
              key={post.id}
              to={`/content/${post.id}`}
              className={`block p-6 rounded-xl border transition-all duration-200 hover:shadow-md group ${
                isTop3
                  ? 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200 hover:border-orange-300'
                  : 'bg-white border-gray-100 hover:border-blue-200'
              }`}
            >
              <div className="flex items-start gap-5">
                {/* Rank Number */}
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold ${
                    rank === 1
                      ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-md'
                      : rank === 2
                      ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white shadow-md'
                      : rank === 3
                      ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white shadow-md'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {rank}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3
                    className={`text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors ${
                      isTop3 ? 'text-gray-900' : 'text-gray-800'
                    }`}
                  >
                    {post.title}
                  </h3>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                        />
                      </svg>
                      {author.name}
                    </span>
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                        />
                      </svg>
                      {post.category}
                    </span>
                  </div>

                  {/* Tags */}
                  {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Resonance Count */}
                <div className="flex-shrink-0 text-right">
                  <div className="flex items-center gap-1.5 text-orange-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span className="text-lg font-bold">{post.likesCount}</span>
                  </div>
                  <span className="text-xs text-gray-400 mt-1">次共鸣</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default HotInsights;
