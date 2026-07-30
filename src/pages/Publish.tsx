import React, { useState, useRef } from 'react';

export default function Publish() {
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [aiProcess, setAiProcess] = useState('');
  const [takeaway, setTakeaway] = useState('');
  const [chatLog, setChatLog] = useState('');
  const [files, setFiles] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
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

  const canSubmit = title.trim() && (question.trim() || aiProcess.trim() || takeaway.trim());

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">分享一次AI共鸣</h1>
          <p className="mt-2 text-gray-500">记录你与AI交流中有意义的瞬间</p>
        </div>

        <div className="space-y-6">
          {/* Title */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">标题</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="给这次共鸣起个名字"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
            />
          </div>

          {/* My Question */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">我的问题</label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="你最初想问AI什么？"
              rows={3}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none"
            />
          </div>

          {/* AI Process */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">AI交流过程</label>
              <button
                onClick={() => {
                  if (aiProcess.trim()) setAiProcess('');
                }}
                className="text-xs px-3 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                ✨ AI帮我整理
              </button>
            </div>
            <textarea
              value={aiProcess}
              onChange={(e) => setAiProcess(e.target.value)}
              placeholder="你和AI是怎么交流的？可以粘贴聊天记录…"
              rows={6}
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

          {/* File Upload */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-3">聊天截图</label>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={handleFileSelect}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                isDragging
                  ? 'border-gray-900 bg-gray-50'
                  : 'border-gray-200 hover:border-gray-300'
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

          {/* Chat Log Import */}
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">粘贴聊天记录</label>
            <textarea
              value={chatLog}
              onChange={(e) => setChatLog(e.target.value)}
              placeholder="直接粘贴你和AI的对话内容…"
              rows={5}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none font-mono text-sm"
            />
          </div>

          {/* Preview */}
          {(title || question || aiProcess || takeaway) && (
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <label className="block text-sm font-medium text-gray-700 mb-3">预览</label>
              <div className="bg-gray-50 rounded-xl p-5 space-y-4">
                {title && <h2 className="text-xl font-bold text-gray-900">{title}</h2>}
                {question && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">我的问题</h4>
                    <p className="text-gray-700 text-sm">{question}</p>
                  </div>
                )}
                {aiProcess && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">AI交流过程</h4>
                    <p className="text-gray-700 text-sm whitespace-pre-wrap">{aiProcess}</p>
                  </div>
                )}
                {takeaway && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">我的收获</h4>
                    <p className="text-gray-700 text-sm">{takeaway}</p>
                  </div>
                )}
                {files.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">附件</h4>
                    <p className="text-gray-500 text-sm">{files.length} 张图片</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            disabled={!canSubmit}
            className={`w-full py-3.5 rounded-xl font-semibold text-white transition-all ${
              canSubmit
                ? 'bg-gray-900 hover:bg-gray-800 shadow-sm'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            发布故事
          </button>
        </div>
      </div>
    </div>
  );
}
