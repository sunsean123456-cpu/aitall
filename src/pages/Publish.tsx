import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { postAPI, aiAPI } from '../api';

export default function Publish() {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [aiInsight, setAiInsight] = useState('');
  const [takeaway, setTakeaway] = useState('');
  const [chatLog, setChatLog] = useState('');
  const [category, setCategory] = useState('其他');
  const [tags, setTags] = useState('');
  const [files, setFiles] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files)
      .filter((f) => f.type.startsWith('image/'))
      .map((f) => f.name);
    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  const handleFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || [])
      .filter((f) => f.type.startsWith('image/'))
      .map((f) => f.name);
    setFiles((prev) => [...prev, ...selected]);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const canSubmit = title.trim() && question.trim();

  // Parse chat log into chatHistory array
  const parseChatLog = () => {
    if (!chatLog.trim()) return [];
    const lines = chatLog.split('\n').filter(l => l.trim());
    const history: Array<{ role: string; content: string }> = [];
    let currentRole = '';
    let currentContent = '';

    lines.forEach(line => {
      if (line.match(/^(我|用户|user)[:：]/i)) {
        if (currentRole && currentContent) {
          history.push({ role: currentRole, content: currentContent.trim() });
        }
        currentRole = 'user';
        currentContent = line.replace(/^(我|用户|user)[:：]\s*/, '');
      } else if (line.match(/^(AI|ai|助手)[:：]/i)) {
        if (currentRole && currentContent) {
          history.push({ role: currentRole, content: currentContent.trim() });
        }
        currentRole = 'ai';
        currentContent = line.replace(/^(AI|ai|助手)[:：]\s*/, '');
      } else {
        currentContent += '\n' + line;
      }
    });

    if (currentRole && currentContent) {
      history.push({ role: currentRole, content: currentContent.trim() });
    }

    return history;
  };

  const handleAIOrganize = async () => {
    if (!chatLog.trim()) return;
    setLoading(true);
    setError('');
    try {
      const history = parseChatLog();
      const result = await aiAPI.organize({ chatHistory: history, originalQuestion: question || undefined });
      if (result.title) setTitle(result.title);
      if (result.question) setQuestion(result.question);
      if (result.aiInsight) setAiInsight(result.aiInsight);
      if (result.userTakeaway) setTakeaway(result.userTakeaway);
      if (result.tags?.length) setTags(result.tags.join(', '));
      if (result.category) setCategory(result.category);
    } catch (err: any) {
      setError(err.response?.data?.error || 'AI 整理失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError('');

    try {
      const chatHistory = parseChatLog();
      const tagList = tags.split(/[,，]/).map(t => t.trim()).filter(Boolean);

      const result = await postAPI.create({
        title,
        question,
        aiInsight,
        userTakeaway: takeaway,
        tags: tagList,
        category,
        chatHistory: chatHistory.length > 0 ? chatHistory : undefined,
      });

      setSuccess(true);
      setTimeout(() => {
        navigate(`/content/${result.id}`);
      }, 1500);
    } catch (err: any) {
      const errMsg = err.response?.data?.error || err.response?.data?.message || '发布失败';
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-900">发布成功！</h2>
          <p className="text-gray-500 mt-2">正在跳转到内容页面...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">分享一次AI共鸣</h1>
          <p className="mt-2 text-gray-500">记录你与AI交流中有意义的瞬间</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">标题 *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="给这次共鸣起个名字"
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
            />
          </div>

          {/* Category */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">分类</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              {['其他', '教育', '科技', '生活', '情感', '学习', '工作', '创业'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">标签（逗号分隔）</label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="AI教育, 家庭教育, 未来技能"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900"
            />
          </div>

          {/* My Question */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">我的问题 *</label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="你最初想问AI什么？"
              rows={3}
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none"
            />
          </div>

          {/* AI Process */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">AI洞察</label>
            </div>
            <textarea
              value={aiInsight}
              onChange={(e) => setAiInsight(e.target.value)}
              placeholder="AI给了你什么启发？"
              rows={4}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none"
            />
          </div>

          {/* Takeaway */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">我的最终收获</label>
            <textarea
              value={takeaway}
              onChange={(e) => setTakeaway(e.target.value)}
              placeholder="这次交流让你学到了什么？有什么新的理解？"
              rows={4}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none"
            />
          </div>

          {/* Chat Log Import */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">粘贴聊天记录（可选）</label>
              <button
                type="button"
                onClick={handleAIOrganize}
                disabled={!chatLog.trim() || loading}
                className="text-xs px-3 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {loading ? '处理中...' : '✨ AI帮我整理'}
              </button>
            </div>
            <textarea
              value={chatLog}
              onChange={(e) => setChatLog(e.target.value)}
              placeholder="直接粘贴你和AI的对话内容…&#10;格式：&#10;我: 你的问题&#10;AI: AI的回答"
              rows={5}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none font-mono text-sm"
            />
          </div>

          {/* File Upload */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-3">聊天截图</label>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={handleFileSelect}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                isDragging ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-3xl mb-2">📎</div>
              <p className="text-sm text-gray-500">拖拽图片到这里，或点击选择文件</p>
              <p className="text-xs text-gray-400 mt-1">支持 PNG、JPG、WebP</p>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {files.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                    <span className="text-sm text-gray-600">{file}</span>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                      className="text-gray-400 hover:text-gray-600 text-xs"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!canSubmit || loading}
            className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all ${
              canSubmit && !loading
                ? 'bg-gray-900 hover:bg-gray-800 shadow-sm'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            {loading ? '发布中...' : '发布故事'}
          </button>
        </form>
      </div>
    </div>
  );
}
