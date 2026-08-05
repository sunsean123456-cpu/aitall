import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postAPI } from '../api';
import ContentCard from '../components/ContentCard';
import { Post } from '../types';

const categories = ['全部', '教育', '科技', '生活', '情感', '学习', '工作', '创业'];

export default function Explore() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [trendingTags, setTrendingTags] = useState<Array<{ name: string; count: number }>>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const params: any = { limit: 20 };
        if (activeCategory !== '全部') params.category = activeCategory;
        if (searchQuery) params.search = searchQuery;

        const [postsRes, tagsRes] = await Promise.all([
          postAPI.getAll(params),
          postAPI.getTrendingTags(),
        ]);

        setPosts(postsRes.data || []);
        setTrendingTags(tagsRes || []);
      } catch (err) {
        console.error('Failed to load explore data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Search Bar */}
      <div className="mb-8">
        <div className="relative max-w-2xl mx-auto">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="搜索洞察、话题或关键词..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-400 shadow-sm"
          />
        </div>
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
            {cat}
          </button>
        ))}
      </div>

      <div className="flex gap-8">
        {/* Main Content */}
        <div className="flex-1">
          {loading ? (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg">加载中...</p>
            </div>
          ) : (
            <>
              <div className="columns-1 md:columns-2 xl:columns-3 gap-5 space-y-5">
                {posts.map((post) => (
                  <div key={post.id} className="break-inside-avoid">
                    <ContentCard post={post} />
                  </div>
                ))}
              </div>

              {posts.length === 0 && (
                <div className="text-center py-16 text-gray-400">
                  <p className="text-lg">暂无相关洞察</p>
                  <p className="text-sm mt-2">换个关键词试试吧</p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sidebar - Trending Tags */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          <div className="bg-white rounded-xl border border-gray-100 p-5 sticky top-24">
            <h3 className="text-lg font-bold text-gray-900 mb-4">🔥 热门话题</h3>
            <div className="space-y-2">
              {trendingTags.map((tag, idx) => (
                <Link
                  key={tag.name}
                  to={`/explore?search=${encodeURIComponent(tag.name)}`}
                  className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-bold ${idx < 3 ? 'text-orange-500' : 'text-gray-400'}`}>
                      {idx + 1}
                    </span>
                    <span className="text-sm text-gray-700">#{tag.name}</span>
                  </div>
                  <span className="text-xs text-gray-400">{tag.count}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
