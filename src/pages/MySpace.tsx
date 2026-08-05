import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { authAPI, postAPI, userAPI } from '../api';
import ContentCard from '../components/ContentCard';
import { Post } from '../types';

const TABS = ['我的故事', '收藏', '点赞', '编辑资料'] as const;
type Tab = (typeof TABS)[number];

export default function MySpace() {
  const [activeTab, setActiveTab] = useState<Tab>('我的故事');
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [myPosts, setMyPosts] = useState<Post[]>([]);
  const [collections, setCollections] = useState<Post[]>([]);
  const [likes, setLikes] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userData, statsData] = await Promise.all([
          authAPI.getCurrentUser(),
          userAPI.getMyStats(),
        ]);
        setUser(userData);
        setStats(statsData);

        const [postsRes, collRes, likesRes] = await Promise.all([
          postAPI.getAll({ limit: 20 }).then(res => {
            // Filter to only user's posts
            const allPosts = res.data || [];
            return allPosts.filter((p: Post) => p.author?.id === userData.id);
          }),
          userAPI.getMyCollections({ limit: 20 }),
          userAPI.getMyLikes({ limit: 20 }),
        ]);

        setMyPosts(postsRes);
        setCollections(collRes.data || []);
        setLikes(likesRes.data || []);
      } catch (err) {
        console.error('Failed to load my space:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="max-w-4xl mx-auto px-4 py-8 text-center text-gray-500">加载中...</div>;
  }

  if (!user) {
    return <div className="max-w-4xl mx-auto px-4 py-8 text-center text-gray-500">请先登录</div>;
  }

  const currentLevel = user.level || 'AI探索者';
  const progress = Math.min(100, Math.round((stats?.postsCount || 0) * 10));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-3xl font-bold text-blue-600">
              {user.nickname?.charAt(0) || '🧑‍💻'}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-gray-900">{user.nickname}</h1>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                  {currentLevel}
                </span>
              </div>
              <div className="mt-3 flex items-center gap-6 text-sm text-gray-500">
                <span><strong className="text-gray-900">{stats?.postsCount || 0}</strong> 故事</span>
                <span><strong className="text-gray-900">{stats?.collectionsCount || 0}</strong> 收藏</span>
                <span><strong className="text-gray-900">{stats?.likesCount || 0}</strong> 点赞</span>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('编辑资料')}
              className="px-5 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors"
            >
              编辑资料
            </button>
          </div>

          <div className="mt-6 bg-gray-50 rounded-xl p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">当前等级</span>
              <span className="font-medium text-gray-700">{currentLevel}</span>
            </div>
            <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-gray-400">已发布 {stats?.postsCount || 0} 个故事</p>
          </div>
        </div>
      </div>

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
          <Link
            to="/publish"
            className="my-2 px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors"
          >
            + 发布新故事
          </Link>
        </div>

        <div className="py-6">
          {activeTab === '我的故事' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {myPosts.map((post) => (
                <ContentCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {activeTab === '收藏' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {collections.map((post) => (
                <ContentCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {activeTab === '点赞' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {likes.map((post) => (
                <ContentCard key={post.id} post={post} />
              ))}
            </div>
          )}

          {activeTab === '编辑资料' && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4">编辑资料</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">昵称</label>
                  <input
                    type="text"
                    defaultValue={user.nickname}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">简介</label>
                  <textarea
                    defaultValue={user.bio || ''}
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
                    placeholder="介绍一下自己..."
                  />
                </div>
                <button className="px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors">
                  保存
                </button>
              </div>
            </div>
          )}

          {(activeTab === '我的故事' && myPosts.length === 0) && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-lg">还没有故事</p>
              <p className="text-sm mt-2">分享你的第一个AI共鸣故事吧</p>
              <Link to="/publish" className="inline-block mt-4 px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors">
                发布故事
              </Link>
            </div>
          )}

          {(activeTab === '收藏' && collections.length === 0) && (
            <div className="text-center py-16 text-gray-400">
              <p>暂无收藏</p>
            </div>
          )}

          {(activeTab === '点赞' && likes.length === 0) && (
            <div className="text-center py-16 text-gray-400">
              <p>暂无点赞</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
