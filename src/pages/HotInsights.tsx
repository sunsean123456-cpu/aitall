import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postAPI } from '../api';
import { Post } from '../types';

const sortTabs = ['最新', '热门', '本周'];

export default function HotInsights() {
  const [activeSort, setActiveSort] = useState('最新');
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (activeSort === '热门') {
          const data = await postAPI.getTrending(15);
          setPosts(data || []);
        } else {
          const res = await postAPI.getAll({ limit: 15 });
          setPosts(res.data || []);
        }
      } catch (err) {
        console.error('Failed to load hot insights:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeSort]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">热门洞察</h1>
        <p className="text-gray-600">发现社区中最受共鸣的思想碰撞</p>
      </div>

      <div className="mb-8 flex gap-2 border-b border-gray-200">
        {sortTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSort(tab)}
            className={`px-5 py-3 text-sm font-medium transition-colors relative ${
              activeSort === tab ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab}
            {activeSort === tab && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-t" />
            )}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-16 text-gray-400"><p>加载中...</p></div>
      ) : (
        <div className="space-y-4">
          {posts.map((post, idx) => {
            const rank = idx + 1;
            const isTop3 = rank <= 3;
            return (
              <Link
                key={post.id}
                to={`/content/${post.id}`}
                className={`block p-6 rounded-xl border transition-all duration-200 hover:shadow-md group ${
                  isTop3 ? 'bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200 hover:border-orange-300' : 'bg-white border-gray-100 hover:border-blue-200'
                }`}
              >
                <div className="flex items-start gap-5">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-xl font-bold ${
                    rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-md'
                      : rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-400 text-white shadow-md'
                        : rank === 3 ? 'bg-gradient-to-br from-amber-600 to-amber-700 text-white shadow-md'
                          : 'bg-gray-100 text-gray-500'
                  }`}>
                    {rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className={`text-lg font-semibold mb-2 group-hover:text-blue-600 transition-colors ${isTop3 ? 'text-gray-900' : 'text-gray-800'}`}>
                      {post.title}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>👤 {post.author.nickname}</span>
                      <span>🏷️ {post.category}</span>
                    </div>
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {post.tags.map((tag) => (
                          <span key={tag} className="text-xs text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full">#{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <div className="flex items-center gap-1.5 text-orange-500">
                      <span>❤️</span>
                      <span className="text-lg font-bold">{post.likesCount}</span>
                    </div>
                    <span className="text-xs text-gray-400 mt-1">次共鸣</span>
                  </div>
                </div>
              </Link>
            );
          })}
          {posts.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg">暂无洞察</p>
              <p className="text-sm mt-2">成为第一个分享者吧</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
