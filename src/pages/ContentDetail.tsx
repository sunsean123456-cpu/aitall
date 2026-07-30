import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postAPI, commentAPI } from '../api';
import { useTranslation } from 'react-i18next';
import { Post, Comment } from '../types';

const ContentDetail: React.FC = () => {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [liked, setLiked] = useState(false);
  const [collected, setCollected] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postData = await postAPI.getById(id!);
        setPost(postData.post);
        
        const commentsData = await commentAPI.getByPostId(id!, { limit: 20 });
        setComments(commentsData.comments || []);
        
        // Check if user has liked/collected this post
        // This would require additional API calls based on auth state
      } catch (err) {
        setError('Failed to load content');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleLike = async () => {
    try {
      const response = await postAPI.like(id!);
      setLiked(response.liked);
      // Update post like count locally
      if (post) {
        setPost({
          ...post,
          likesCount: response.liked ? post.likesCount + 1 : post.likesCount - 1,
        });
      }
    } catch (err) {
      console.error('Failed to like post:', err);
    }
  };

  const handleCollect = async () => {
    try {
      const response = await postAPI.collect(id!);
      setCollected(response.collected);
      // Update post collection count locally
      if (post) {
        setPost({
          ...post,
          collectionsCount: response.collected ? post.collectionsCount + 1 : post.collectionsCount - 1,
        });
      }
    } catch (err) {
      console.error('Failed to collect post:', err);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    try {
      const response = await commentAPI.create({ postId: id!, content: newComment });
      setComments([...comments, response.comment]);
      setNewComment('');
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center">
        <div className="text-red-500">{error}</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center">
        <div className="text-gray-500">Content not found</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/explore" className="hover:text-primary-600">{t('nav.explore')}</Link>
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
              {post.author.nickname.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Link to={`/author/${post.author.id}`} className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                  {post.author.nickname}
                </Link>
                <span className="px-2 py-0.5 text-xs bg-accent-100 text-accent-600 rounded-full">{post.author.level}</span>
              </div>
              <div className="text-sm text-gray-500">
                {new Date(post.createdAt).toLocaleDateString()} · {Math.ceil(post.question.length / 200)} {t('detail.readTime')}
              </div>
            </div>
            <button className="btn-secondary text-sm px-4 py-2">{t('detail.follow')}</button>
          </div>

          {/* Content Sections */}
          <div className="prose prose-lg max-w-none">
            {/* 原始问题 */}
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">🎯</span> {t('detail.originalQuestion')}
              </h2>
              <div className="bg-gray-50 border-l-4 border-primary-400 rounded-r-lg p-6 text-gray-700 leading-relaxed">
                {post.question}
              </div>
            </section>

            {/* AI交流过程 */}
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">💬</span> {t('detail.aiProcess')}
              </h2>
              <div className="space-y-4">
                {post.chatHistory?.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-5 py-4 ${
                      msg.role === 'user'
                        ? 'bg-primary-500 text-white rounded-br-md'
                        : 'bg-white border border-gray-200 text-gray-700 rounded-bl-md shadow-sm'
                    }`}>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-medium ${msg.role === 'user' ? 'text-primary-100' : 'text-accent-500'}`}>
                          {msg.role === 'user' ? '👤 ' + t('detail.originalQuestion') : '🤖 AI'}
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
                <span className="text-2xl">💡</span> {t('detail.keyInsight')}
              </h2>
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 border border-primary-100 rounded-2xl p-6">
                <p className="text-gray-800 leading-relaxed text-lg">{post.aiInsight}</p>
              </div>
            </section>

            {/* 最终思考 */}
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">🌟</span> {t('detail.finalThought')}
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
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${liked ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'}`}
            >
              <span>{liked ? '❤️' : '🤍'}</span>
              <span>{t('card.resonance')} {post.likesCount}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600 transition-all">
              <span>💬</span>
              <span>{t('card.comment')} {post._count?.comments || post.commentsCount}</span>
            </button>
            <button
              onClick={handleCollect}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${collected ? 'bg-yellow-50 text-yellow-600' : 'bg-gray-100 text-gray-600 hover:bg-yellow-50 hover:text-yellow-600'}`}
            >
              <span>{collected ? '⭐' : '☆'}</span>
              <span>{t('card.collect')} {post.collectionsCount}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:shadow-md transition-all">
              <span>🔄</span>
              <span>{t('card.tryIt')}</span>
            </button>
          </div>

          {/* Comments */}
          <section className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              {t('card.comment')} ({post._count?.comments || post.commentsCount})
            </h3>
            
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
              />
              <div className="mt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  Comment
                </button>
              </div>
            </form>
            
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white font-medium text-sm flex-shrink-0">
                    {comment.author.nickname.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900 text-sm">{comment.author.nickname}</span>
                      <span className="text-xs text-gray-400">
                        {new Date(comment.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{comment.content}</p>
                    <div className="flex gap-4 mt-2">
                      <button className="text-xs text-gray-400 hover:text-primary-500">👍 Like</button>
                      <button className="text-xs text-gray-400 hover:text-primary-500">💬 Reply</button>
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
              <h3 className="font-bold text-gray-900 mb-4">{t('detail.similarInsights')}</h3>
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="group">
                    <h4 className="text-sm font-medium text-gray-700 group-hover:text-primary-600 line-clamp-2 transition-colors">
                      Similar post title {idx + 1}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">2026-07-30</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 热门讨论 */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">{t('detail.hotDiscussions')}</h3>
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className={`text-lg font-bold ${idx < 3 ? 'text-red-500' : 'text-gray-300'}`}>
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-700 group-hover:text-primary-600 line-clamp-2 transition-colors">
                        Hot discussion title {idx + 1}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1">❤️ {Math.floor(Math.random() * 100)}</p>
                    </div>
                  </div>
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
