import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { postAPI } from '../api';
import ContentCard from '../components/ContentCard';
import { useTranslation } from 'react-i18next';
import { Post } from '../types';

const Home: React.FC = () => {
  const { t } = useTranslation();
  const [featuredInsights, setFeaturedInsights] = useState<Post[]>([]);
  const [latestInsights, setLatestInsights] = useState<Post[]>([]);
  const [trendingTags, setTrendingTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        // Get featured insights (first 5 posts)
        const allPosts = await postAPI.getAll({ limit: 10 });
        const posts = Array.isArray(allPosts?.data) ? allPosts.data : (Array.isArray(allPosts?.posts) ? allPosts.posts : []);
        setLatestInsights(posts);
        setFeaturedInsights(posts.slice(0, 5));
        
        // Generate trending tags from popular posts
        const allTags = posts.flatMap((p: any) => p.tags || []);
        const tagCounts: Record<string, number> = {};
        allTags.forEach((tag: string) => {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });
        
        const sortedTags = Object.entries(tagCounts)
          .sort(([,a], [,b]) => b - a)
          .slice(0, 10)
          .map(([tag]) => tag);
        
        setTrendingTags(sortedTags);
      } catch (error) {
        console.error('Failed to load home data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        {/* Background network visualization */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-[10%] w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
          <div className="absolute top-20 left-[25%] w-3 h-3 bg-purple-400 rounded-full animate-pulse delay-100" />
          <div className="absolute top-16 left-[40%] w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-200" />
          <div className="absolute top-32 left-[55%] w-2.5 h-2.5 bg-blue-300 rounded-full animate-pulse delay-300" />
          <div className="absolute top-12 left-[70%] w-2 h-2 bg-purple-300 rounded-full animate-pulse delay-400" />
          <div className="absolute top-28 left-[85%] w-3 h-3 bg-cyan-300 rounded-full animate-pulse delay-500" />
          <div className="absolute bottom-20 left-[15%] w-2 h-2 bg-blue-300 rounded-full animate-pulse delay-600" />
          <div className="absolute bottom-32 left-[35%] w-2.5 h-2.5 bg-purple-400 rounded-full animate-pulse" />
          <div className="absolute bottom-16 left-[60%] w-2 h-2 bg-cyan-400 rounded-full animate-pulse delay-200" />
          <div className="absolute bottom-24 left-[80%] w-3 h-3 bg-blue-400 rounded-full animate-pulse delay-400" />
          {/* Connecting lines */}
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <line x1="10%" y1="15%" x2="25%" y2="25%" stroke="#93c5fd" strokeWidth="0.5" opacity="0.4" />
            <line x1="25%" y1="25%" x2="40%" y2="20%" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.4" />
            <line x1="40%" y1="20%" x2="55%" y2="35%" stroke="#67e8f9" strokeWidth="0.5" opacity="0.4" />
            <line x1="55%" y1="35%" x2="70%" y2="15%" stroke="#93c5fd" strokeWidth="0.5" opacity="0.4" />
            <line x1="70%" y1="15%" x2="85%" y2="30%" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.4" />
            <line x1="15%" y1="75%" x2="35%" y2="80%" stroke="#67e8f9" strokeWidth="0.5" opacity="0.4" />
            <line x1="35%" y1="80%" x2="60%" y2="85%" stroke="#93c5fd" strokeWidth="0.5" opacity="0.4" />
            <line x1="60%" y1="85%" x2="80%" y2="78%" stroke="#c4b5fd" strokeWidth="0.5" opacity="0.4" />
          </svg>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-snug">
            {t('hero.title')}
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {t('hero.subtitleLine1')}
              <br />
              {t('hero.subtitleLine2')}
            </span>
          </h1>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            {t('hero.subtitleLine1')}
            {t('hero.subtitleLine2')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/explore"
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-blue-200"
            >
              {t('hero.explore')}
            </Link>
            <Link
              to="/publish"
              className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-medium rounded-full hover:bg-blue-50 transition-colors"
            >
              {t('hero.share')}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-8 md:gap-16 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900">12,847</div>
              <div className="text-sm text-gray-500">{t('stats.insights')}</div>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div>
              <div className="text-2xl font-bold text-gray-900">3,291</div>
              <div className="text-sm text-gray-500">{t('stats.creators')}</div>
            </div>
            <div className="w-px h-10 bg-gray-200" />
            <div>
              <div className="text-2xl font-bold text-gray-900">89,432</div>
              <div className="text-sm text-gray-500">{t('stats.resonances')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 今日AI洞察 */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{t('home.dailyInsights')}</h2>
          <Link to="/explore" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            {t('home.viewAll')}
          </Link>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 snap-x">
          {featuredInsights.map((post) => (
            <div key={post.id} className="flex-shrink-0 w-72 snap-start">
              <ContentCard post={post} />
            </div>
          ))}
        </div>
      </section>

      {/* 最新洞察 + 热门话题 */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('home.latestInsights')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {latestInsights.slice(0, 6).map((post) => (
                <ContentCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          {/* 热门话题 Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-100 p-5 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 mb-4">{t('home.trendingTopics')}</h3>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((tag) => (
                  <Link
                    key={tag}
                    to={`/explore?tag=${encodeURIComponent(tag)}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 text-gray-700 text-sm rounded-full transition-colors border border-gray-100"
                  >
                    <span>#</span>
                    <span>{tag}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Home;
