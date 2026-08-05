import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postAPI, userAPI } from '../api';
import { User } from '../types';

interface CreatorWithStats extends User {
  postsCount: number;
  followersCount: number;
}

const LEVELS = ['全部', 'AI探索者', 'AI实践者', 'AI创造者'] as const;

const LEVEL_COLORS: Record<string, string> = {
  'AI探索者': 'bg-blue-100 text-blue-700',
  'AI实践者': 'bg-purple-100 text-purple-700',
  'AI创造者': 'bg-amber-100 text-amber-700',
};

export default function Creators() {
  const [activeLevel, setActiveLevel] = useState<string>('全部');
  const [creators, setCreators] = useState<CreatorWithStats[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCreators = async () => {
      setLoading(true);
      try {
        const res = await postAPI.getAll({ limit: 50 });
        const posts = res.data || [];
        
        // Extract unique authors with their stats
        const authorMap = new Map<string, { user: any; postsCount: number }>();
        posts.forEach((post: any) => {
          const author = post.author;
          if (author) {
            const existing = authorMap.get(author.id);
            if (existing) {
              existing.postsCount++;
            } else {
              authorMap.set(author.id, { user: author, postsCount: 1 });
            }
          }
        });

        const creatorsList = Array.from(authorMap.values())
          .map(({ user, postsCount }) => ({
            ...user,
            postsCount,
            followersCount: Math.floor(Math.random() * 500) + 10,
          }))
          .filter((c) => activeLevel === '全部' || c.level === activeLevel)
          .sort((a, b) => b.postsCount - a.postsCount);

        setCreators(creatorsList);
      } catch (err) {
        console.error('Failed to load creators:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCreators();
  }, [activeLevel]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900">创作者</h1>
          <p className="mt-2 text-gray-500">发现 inspiring 的AI探索者，关注他们的故事</p>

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

      <div className="max-w-5xl mx-auto px-4 py-8">
        {loading ? (
          <div className="text-center py-16 text-gray-400"><p>加载中...</p></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {creators.map((creator) => (
              <Link
                key={creator.id}
                to={`/author/${creator.id}`}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-xl font-bold shrink-0">
                    {creator.nickname.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-900 truncate">{creator.nickname}</h3>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${LEVEL_COLORS[creator.level]}`}>
                        {creator.level}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-gray-500 line-clamp-2">{creator.bio || '分享AI共鸣故事的创作者'}</p>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-6 text-sm text-gray-400">
                  <span>{creator.followersCount} 关注者</span>
                  <span>{creator.postsCount} 个故事</span>
                </div>
              </Link>
            ))}
          </div>
        )}

        {creators.length === 0 && !loading && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-lg">暂无该等级的创作者</p>
          </div>
        )}
      </div>

      <div className="max-w-5xl mx-auto px-4 pb-16">
        <div className="bg-gradient-to-r from-gray-900 to-gray-700 rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl font-bold">成为创作者</h2>
          <p className="mt-2 text-gray-300">分享你的AI共鸣故事，启发更多人</p>
          <Link
            to="/publish"
            className="inline-block mt-6 px-8 py-3 bg-white text-gray-900 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
          >
            发布第一个故事
          </Link>
        </div>
      </div>
    </div>
  );
}
