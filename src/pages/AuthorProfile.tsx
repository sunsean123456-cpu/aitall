import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { users, posts } from '../data/mockData';
import ContentCard from '../components/ContentCard';

const AuthorProfile: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const author = users.find((u) => u.id === id) || users[0];
  const authorPosts = posts.filter((p) => p.authorId === id);
  
  // Mock stats
  const followers = Math.floor(Math.random() * 5000) + 100;
  const following = Math.floor(Math.random() * 200) + 10;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white text-4xl font-bold">
              {(author.name || author.nickname).charAt(0)}
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{author.name || author.nickname}</h1>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-accent-100 text-accent-700 text-sm font-medium rounded-full">
                    {author.level}
                  </span>
                  <span className="text-gray-500 text-sm">Joined 2025</span>
                </div>
                <p className="text-gray-600 max-w-2xl">{author.bio || 'This creator shares insights about AI collaboration and human-AI co-creation.'}</p>
              </div>
              
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:opacity-90 transition-opacity">
                {t('detail.follow')}
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{authorPosts.length}</div>
                <div className="text-sm text-gray-500">{t('profile.stories')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{followers}</div>
                <div className="text-sm text-gray-500">{t('profile.followers')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{following}</div>
                <div className="text-sm text-gray-500">{t('profile.following')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="flex gap-8 border-b border-gray-200">
          <button className="pb-4 font-medium text-blue-600 border-b-2 border-blue-600">
            {t('profile.stories')}
          </button>
          <button className="pb-4 text-gray-500 hover:text-gray-700">
            {t('profile.collections')}
          </button>
          <button className="pb-4 text-gray-500 hover:text-gray-700">
            {t('profile.likes')}
          </button>
          <button className="pb-4 text-gray-500 hover:text-gray-700">
            {t('profile.experiments')}
          </button>
        </div>
      </div>

      {/* Stories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {authorPosts.map((post) => (
          <ContentCard key={post.id} post={post} />
        ))}
      </div>

      {authorPosts.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-lg">No stories yet</p>
          <p className="text-sm mt-2">This creator hasn't shared any AI insights yet</p>
        </div>
      )}
    </div>
  );
};

export default AuthorProfile;
