import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { posts, users } from '../data/mockData';

const ContentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = posts.find((p) => p.id === id) || posts[0];
  const author = users.find((u) => u.id === post.authorId) || users[0];
  const relatedPosts = posts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 3);
  const trendingPosts = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 4);

  const [liked, setLiked] = useState(false);
  const [collected, setCollected] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/explore" className="hover:text-primary-600">探索</Link>
        <span>/</span>
        <span className="text-gray-400">{post.category}</span>
        <span>/</span>
        <span className="text-gray-700 truncate max-w-[200px]">{post.title}</span>
      </nav>

      <div className="flex gap-8">
        {/* Main Content */}
        <div className="flex-1 max-w-3xl">
          {/* Title */}
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            {post.title}
          </h1>

          {/* Author Bar */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white font-semibold text-lg">
              {author.name.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
              <Link to={`/author/${author.id}`} className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">{author.name}</Link>
                <span className="px-2 py-0.5 text-xs bg-accent-100 text-accent-600 rounded-full">{author.level}</span>
              </div>
              <div className="text-sm text-gray-500">
                {post.date} · {Math.ceil(post.question.length / 200)} 分钟阅读
              </div>
            </div>
            <button className="btn-secondary text-sm px-4 py-2">关注</button>
          </div>

          {/* Content Sections */}
          <div className="prose prose-lg max-w-none">
            {/* 原始问题 */}
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">🎯</span> 原始问题
              </h2>
              <div className="bg-gray-50 border-l-4 border-primary-400 rounded-r-lg p-6 text-gray-700 leading-relaxed">
                {post.question}
              </div>
            </section>

            {/* AI交流过程 */}
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">💬</span> AI交流过程
              </h2>
              <div className="space-y-4">
                {post.chatHistory.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-5 py-4 ${
                      msg.role === 'user'
                        ? 'bg-primary-500 text-white rounded-br-md'
                        : 'bg-white border border-gray-200 text-gray-700 rounded-bl-md shadow-sm'
                    }`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-medium ${msg.role === 'user' ? 'text-primary-100' : 'text-accent-500'}`}>
                          {msg.role === 'user' ? '👤 我' : '🤖 AI'}
                        </span>
                      </div>
                      <p className="leading-relaxed text-[15px]">{msg.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 关键洞察 */}
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">💡</span> 关键洞察
              </h2>
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-100 rounded-2xl p-6">
                <p className="text-gray-800 leading-relaxed text-lg">{post.aiInsight}</p>
              </div>
            </section>

            {/* 最终思考 */}
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">🌟</span> 最终思考
              </h2>
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <p className="text-gray-800 leading-relaxed">{post.userTakeaway}</p>
              </div>
            </section>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1.5 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-primary-50 hover:text-primary-600 cursor-pointer transition-colors">
                #{tag}
              </span>
            ))}
          </div>

          {/* Action Bar */}
          <div className="flex items-center gap-6 py-6 border-t border-b border-gray-200 mb-10">
            <button
              onClick={() => setLiked(!liked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${liked ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'}`}
            >
              <span>{liked ? '❤️' : '🤍'}</span>
              <span>共鸣 {post.likes + (liked ? 1 : 0)}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600 transition-all">
              <span>💬</span>
              <span>评论 {post.comments}</span>
            </button>
            <button
              onClick={() => setCollected(!collected)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${collected ? 'bg-yellow-50 text-yellow-600' : 'bg-gray-100 text-gray-600 hover:bg-yellow-50 hover:text-yellow-600'}`}
            >
              <span>{collected ? '⭐' : '☆'}</span>
              <span>收藏 {post.collections + (collected ? 1 : 0)}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-md transition-all">
              <span>🔄</span>
              <span>我也试试</span>
            </button>
          </div>

          {/* Comments */}
          <section className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6">评论 ({post.comments})</h3>
            <div className="space-y-6">
              {[
                { name: '林小雨', avatar: 'L', content: '太有共鸣了！我也在用类似的方法，AI帮我发现了很多自己看不到的盲点。', time: '2小时前' },
                { name: '张明远', avatar: 'Z', content: '这个思路很棒，收藏了。请问你用的是哪个AI工具？', time: '3小时前' },
                { name: '王思琪', avatar: 'W', content: '分享得很详细，期待更多这样的案例！', time: '5小时前' },
              ].map((comment, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white font-medium text-sm flex-shrink-0">
                    {comment.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900 text-sm">{comment.name}</span>
                      <span className="text-xs text-gray-400">{comment.time}</span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{comment.content}</p>
                    <div className="flex gap-4 mt-2">
                      <button className="text-xs text-gray-400 hover:text-primary-500">👍 赞</button>
                      <button className="text-xs text-gray-400 hover:text-primary-500">💬 回复</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="hidden lg:block w-80 flex-shrink-0">
          <div className="sticky top-24">
            {/* 相似洞察 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <h3 className="font-bold text-gray-900 mb-4">相似洞察</h3>
              <div className="space-y-4">
                {relatedPosts.map((p) => (
                  <Link key={p.id} to={`/content/${p.id}`} className="block group">
                    <h4 className="text-sm font-medium text-gray-700 group-hover:text-primary-600 line-clamp-2 transition-colors">
                      {p.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">{p.date}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* 热门讨论 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">🔥 热门讨论</h3>
              <div className="space-y-4">
                {trendingPosts.map((p, idx) => (
                  <Link key={p.id} to={`/content/${p.id}`} className="flex gap-3 group">
                    <span className={`text-lg font-bold ${idx < 3 ? 'text-red-500' : 'text-gray-300'}`}>
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-700 group-hover:text-primary-600 line-clamp-2 transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1">❤️ {p.likes}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default ContentDetail;
