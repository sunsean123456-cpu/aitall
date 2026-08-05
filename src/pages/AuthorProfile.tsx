import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postAPI, userAPI } from '../api';
import ContentCard from '../components/ContentCard';
import { Post } from '../types';

export default function AuthorProfile() {
  const { id } = useParams<{ id: string }>();
  const [author, setAuthor] = useState<any>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [following, setFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userData, postsRes] = await Promise.all([
          userAPI.getById(id!),
          userAPI.getUserPosts(id!, { limit: 20 }),
        ]);
        setAuthor(userData);
        setPosts(postsRes.data || []);
        
        try {
          const followRes = await userAPI.checkFollowing(id!);
          setFollowing(followRes.following);
        } catch {
          setFollowing(false);
        }
      } catch (err) {
        console.error('Failed to load author profile:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleFollow = async () => {
    try {
      const res = await userAPI.follow(id!);
      setFollowing(res.following);
    } catch (err) {
      console.error('Failed to follow:', err);
    }
  };

  if (loading) {
    return <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-500">加载中...</div>;
  }

  if (!author) {
    return <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-500">用户不存在</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
              {author.nickname.charAt(0)}
            </div>
          </div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{author.nickname}</h1>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-accent-100 text-accent-700 text-sm font-medium rounded-full">
                    {author.level}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {author.createdAt ? new Date(author.createdAt).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long' }) : ''}
                  </span>
                </div>
                <p className="text-gray-600 max-w-2xl">{author.bio || '分享AI共鸣故事的创作者'}</p>
              </div>
              
              <button
                onClick={handleFollow}
                className={`px-6 py-3 font-medium rounded-full transition-opacity ${
                  following
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:opacity-90'
                }`}
              >
                {following ? '已关注' : '关注'}
              </button>
            </div>

            <div className="flex gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{author.postsCount || posts.length}</div>
                <div className="text-sm text-gray-500">故事</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{author.followersCount || 0}</div>
                <div className="text-sm text-gray-500">关注者</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{author.followingCount || 0}</div>
                <div className="text-sm text-gray-500">关注</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex gap-8 border-b border-gray-200">
          <button className="pb-4 font-medium text-blue-600 border-b-2 border-blue-600">
            故事
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <ContentCard key={post.id} post={post} />
        ))}
      </div>

      {posts.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">暂无故事</p>
          <p className="text-sm mt-2">这位创作者还没有分享过内容</p>
        </div>
      )}
    </div>
  );
}
