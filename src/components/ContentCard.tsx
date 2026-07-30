import React from 'react';
import { Link } from 'react-router-dom';
import { users } from '../data/mockData';

interface ContentCardProps {
  post: {
    id: string;
    title: string;
    category?: string;
    tags: string[];
    authorId: string;
    question: string;
    aiInsight: string;
    userTakeaway: string;
    likes: number;
    comments: number;
    collections: number;
    date: string;
  };
}

const ContentCard: React.FC<ContentCardProps> = ({ post }) => {
  const author = users.find((u) => u.id === post.authorId) || users[0];
  const avatarColors = [
    'from-blue-400 to-blue-600',
    'from-purple-400 to-purple-600',
    'from-cyan-400 to-cyan-600',
    'from-pink-400 to-pink-600',
    'from-emerald-400 to-emerald-600',
    'from-amber-400 to-amber-600',
  ];
  const colorIdx = post.authorId.charCodeAt(1) % avatarColors.length;

  return (
    <Link to={`/content/${post.id}`} className="block">
      <article className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden h-full">
        <div className="p-5">
          {/* Author + Date */}
          <div className="flex items-center gap-3 mb-3">
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatarColors[colorIdx]} flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}>
              {author.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <Link to={`/author/${author.id}`} className="text-sm font-medium text-gray-900 hover:text-blue-600 truncate transition-colors">{author.name}</Link>
              <div className="text-xs text-gray-500">{post.date}</div>
            </div>
            {post.category && (
              <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full flex-shrink-0">
                {post.category}
              </span>
            )}
          </div>

          {/* Title */}
          <h2 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 leading-snug">{post.title}</h2>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-xs font-medium bg-blue-50 text-blue-600 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Question Block */}
          <div className="bg-gray-50 border-l-4 border-gray-300 rounded-r-lg p-3 mb-3">
            <div className="text-xs font-semibold text-gray-500 mb-0.5">💭 提问</div>
            <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed">{post.question}</p>
          </div>

          {/* AI Insight Block */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-3 mb-3">
            <div className="text-xs font-semibold text-blue-600 mb-0.5">🤖 AI 洞察</div>
            <p className="text-sm text-gray-800 line-clamp-3 leading-relaxed">{post.aiInsight}</p>
          </div>

          {/* User Takeaway Block */}
          <div className="bg-green-50 rounded-lg p-3 mb-3">
            <div className="text-xs font-semibold text-green-600 mb-0.5">✨ 我的收获</div>
            <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed">{post.userTakeaway}</p>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <span>❤️</span>
              <span className="text-xs">{post.likes}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>💬</span>
              <span className="text-xs">{post.comments}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span>⭐</span>
              <span className="text-xs">{post.collections}</span>
            </div>
            <div className="text-xs text-blue-600 font-medium hover:text-blue-700">
              🔄 我也试试
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
};

export default ContentCard;
