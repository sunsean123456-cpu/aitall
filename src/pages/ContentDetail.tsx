import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postAPI, commentAPI, userAPI } from '../api';
import { Post, Comment } from '../types';

export default function ContentDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [liked, setLiked] = useState(false);
  const [collected, setCollected] = useState(false);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postData = await postAPI.getById(id!);
        setPost(postData);
        
        const commentsData = await commentAPI.getByPostId(id!, { limit: 20 });
        setComments(commentsData || []);
        
        // Check interactions
        try {
          const [likeRes, collectRes, followRes] = await Promise.all([
            postAPI.like(id!).then(() => true).catch(() => false),
            postAPI.collect(id!).then(() => true).catch(() => false),
            userAPI.checkFollowing(postData.author.id).then(res => res.following).catch(() => false),
          ]);
          setLiked(likeRes);
          setCollected(collectRes);
          setFollowing(followRes);
        } catch (err) {
          // Not logged in or other error, interactions will be handled on click
        }
      } catch (err: any) {
        setError(err.response?.data?.error || '内容加载失败');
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

  const handleFollow = async () => {
    if (!post) return;
    try {
      const response = await userAPI.follow(post.author.id);
      setFollowing(response.following);
    } catch (err) {
      console.error('Failed to follow:', err);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    try {
      const response = await commentAPI.create({ postId: id!, content: newComment });
      setComments([response, ...comments]);
      setNewComment('');
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex justify-center">
        <div className="text-gray-500">加载中...</div>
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
        <div className="text-gray-500">内容不存在</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
        <Link to="/explore" className="hover:text-blue-600">探索</Link>
        <span>/</span>
        <span className="text-gray-400">{post.category}</span>
        <span>/</span>
        <span className="text-gray-700 truncate max-w-[200px]">{post.title}</span>
      </nav>

      <div className="flex gap-8">
        <div className="flex-1 max-w-3xl">
          <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            {post.title}
          </h1>

          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-gray-200">
            <Link to={`/author/${post.author.id}`} className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-white font-semibold text-lg">
              {post.author.nickname.charAt(0)}
            </Link>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Link to={`/author/${post.author.id}`} className="font-semibold text-gray-900 hover:text-blue-600 transition-colors">
                  {post.author.nickname}
                </Link>
                <span className="px-2 py-0.5 text-xs bg-accent-100 text-accent-600 rounded-full">{post.author.level}</span>
              </div>
              <div className="text-sm text-gray-500">
                {new Date(post.createdAt).toLocaleDateString()} · {Math.ceil((post.question.length + post.aiInsight.length + post.userTakeaway.length) / 200)} 分钟阅读
              </div>
            </div>
            <button
              onClick={handleFollow}
              className={`btn-secondary text-sm px-4 py-2 ${
                following ? 'bg-gray-100 text-gray-700' : 'bg-blue-600 text-white'
              }`}
            >
              {following ? '已关注' : '关注'}
            </button>
          </div>

          <div className="prose prose-lg max-w-none">
            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">🎯</span> 我的问题
              </h2>
              <div className="bg-gray-50 border-l-4 border-blue-400 rounded-r-lg p-6 text-gray-700 leading-relaxed">
                {post.question}
              </div>
            </section>

            {post.chatHistory?.length > 0 && (
              <section className="mb-10">
                <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                  <span className="text-2xl">💬</span> AI交流过程
                </h2>
                <div className="space-y-4">
                  {post.chatHistory.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl px-5 py-4 ${
                        msg.role === 'user'
                          ? 'bg-blue-500 text-white rounded-br-md'
                          : 'bg-white border border-gray-200 text-gray-700 rounded-bl-md shadow-sm'
                      }`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs font-medium ${msg.role === 'user' ? 'text-blue-100' : 'text-purple-500'}`}>
                            {msg.role === 'user' ? '👤 用户' : '🤖 AI'}
                          </span>
                        </div>
                        <p className="leading-relaxed text-[15px]">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">💡</span> AI洞察
              </h2>
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-100 rounded-2xl p-6">
                <p className="text-gray-800 leading-relaxed text-lg">{post.aiInsight}</p>
              </div>
            </section>

            <section className="mb-10">
              <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900 mb-4">
                <span className="text-2xl">🌟</span> 我的收获
              </h2>
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6">
                <p className="text-gray-800 leading-relaxed">{post.userTakeaway}</p>
              </div>
            </section>
          </div>

          <div className="flex flex-wrap gap-2 mb-8">
            {(post.tags || []).map((tag) => (
              <span key={tag} className="px-3 py-1.5 bg-gray-100 text-gray-600 text-sm rounded-full hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors">
                #{tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-6 py-6 border-t border-b border-gray-200 mb-10">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${liked ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'}`}
            >
              <span>{liked ? '❤️' : '🤍'}</span>
              <span>共鸣 {post.likesCount}</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-all">
              <span>💬</span>
              <span>评论 {comments.length}</span>
            </button>
            <button
              onClick={handleCollect}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${collected ? 'bg-yellow-50 text-yellow-600' : 'bg-gray-100 text-gray-600 hover:bg-yellow-50 hover:text-yellow-600'}`}
            >
              <span>{collected ? '⭐' : '☆'}</span>
              <span>收藏 {post.collectionsCount}</span>
            </button>
            <Link
              to="/publish"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-md transition-all"
            >
              <span>🔄</span>
              <span>我也试试</span>
            </Link>
          </div>

          <section className="mb-10">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              评论 ({comments.length})
            </h3>
            
            <form onSubmit={handleCommentSubmit} className="mb-8">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="添加评论..."
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                rows={3}
              />
              <div className="mt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  发表评论
                </button>
              </div>
            </form>
            
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-4">
                  <Link to={`/author/${comment.author.id}`} className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white font-medium text-sm flex-shrink-0">
                    {comment.author.nickname.charAt(0)}
                  </Link>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Link to={`/author/${comment.author.id}`} className="font-semibold text-gray-900 text-sm hover:text-blue-600">
                        {comment.author.nickname}
                      </Link>
                      <span className="text-xs text-gray-400">
                        {new Date(comment.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{comment.content}</p>
                    <div className="flex gap-4 mt-2">
                      <button className="text-xs text-gray-400 hover:text-blue-500">👍 赞同</button>
                      <button className="text-xs text-gray-400 hover:text-blue-500">💬 回复</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="hidden lg:block w-80 flex-shrink-0">
          <div className="sticky top-24">
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <h3 className="font-bold text-gray-900 mb-4">相似内容</h3>
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, idx) => (
                  <Link key={idx} to="#" className="group block">
                    <h4 className="text-sm font-medium text-gray-700 group-hover:text-blue-600 line-clamp-2 transition-colors">
                      相似的内容标题 {idx + 1}
                    </h4>
                    <p className="text-xs text-gray-400 mt-1">2026-07-30</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4">热门讨论</h3>
              <div className="space-y-4">
                {Array.from({ length: 4 }).map((_, idx) => (
                  <Link key={idx} to="#" className="flex gap-3 group block">
                    <span className={`text-lg font-bold ${idx < 3 ? 'text-red-500' : 'text-gray-300'}`}>
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-700 group-hover:text-blue-600 line-clamp-2 transition-colors">
                        热门讨论标题 {idx + 1}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1">❤️ {Math.floor(Math.random() * 100)}</p>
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
}
