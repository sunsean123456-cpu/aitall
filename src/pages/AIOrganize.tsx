import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { aiAPI } from '../api';

const SAMPLE_INPUT = `我: 你觉得AI能真正理解人类的情感吗？
AI: 这是一个深刻的哲学问题。从技术角度看，我可以识别和分析情感模式，但我是否"真正理解"它们，取决于我们如何定义"理解"。
我: 那你觉得什么是理解？
AI: 理解可能意味着能够预测、回应、并在适当的情境中运用知识。如果从这个角度说，我确实能理解情感——我可以识别你何时悲伤，并给出恰当的回应。`;

type ProcessingStage = 'idle' | 'analyzing' | 'extracting' | 'organizing' | 'done';

const STAGES: { key: ProcessingStage; label: string }[] = [
  { key: 'analyzing', label: '分析对话结构…' },
  { key: 'extracting', label: '提取核心观点…' },
  { key: 'organizing', label: '组织内容…' },
];

export default function AIOrganize() {
  const navigate = useNavigate();
  const [input, setInput] = useState(SAMPLE_INPUT);
  const [stage, setStage] = useState<ProcessingStage>('idle');
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const startProcessing = async () => {
    if (!input.trim()) return;
    setStage('analyzing');
    setCurrentStep(0);
    setError('');
    setResult(null);

    // Parse chat log
    const lines = input.split('\n').filter(l => l.trim());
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

    try {
      const res = await aiAPI.organize({ chatHistory: history });
      setResult(res);
      setStage('done');
    } catch (err: any) {
      setError(err.response?.data?.error || 'AI 整理失败');
      setStage('idle');
    }
  };

  const isProcessing = stage !== 'idle' && stage !== 'done';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">AI智能整理</h1>
          <p className="mt-2 text-gray-500">让AI帮你从对话中提炼精华</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>
        )}

        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <label className="block text-sm font-medium text-gray-700 mb-2">原始对话内容</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={10}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition resize-none font-mono text-sm leading-relaxed"
          />
          <div className="mt-3 flex justify-end">
            {stage === 'idle' && (
              <button
                onClick={startProcessing}
                disabled={!input.trim()}
                className="px-6 py-2.5 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                ✨ 开始整理
              </button>
            )}
            {stage === 'done' && (
              <button
                onClick={() => { setStage('idle'); setCurrentStep(0); setResult(null); }}
                className="px-6 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 transition-colors"
              >
                重新整理
              </button>
            )}
          </div>
        </div>

        {isProcessing && (
          <div className="mt-6 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 rounded-full border-2 border-gray-200" />
                <div className="absolute inset-0 rounded-full border-2 border-t-gray-900 animate-spin" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">AI正在处理</p>
                <p className="text-xs text-gray-500">{STAGES[currentStep]?.label}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              {STAGES.map((s, i) => (
                <div
                  key={s.key}
                  className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                    i < currentStep ? 'bg-gray-900' : i === currentStep ? 'bg-gray-400' : 'bg-gray-100'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {stage === 'done' && result && (
          <div className="mt-6 space-y-5">
            {result.title && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">AI生成的标题</label>
                <h2 className="text-xl font-bold text-gray-900">{result.title}</h2>
              </div>
            )}

            {result.question && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">问题</label>
                <p className="text-gray-700">{result.question}</p>
              </div>
            )}

            {result.aiInsight && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">AI洞察</label>
                <p className="text-gray-700 leading-relaxed">{result.aiInsight}</p>
              </div>
            )}

            {result.userTakeaway && (
              <div className="bg-green-50 rounded-xl p-5 border border-green-200">
                <label className="block text-xs font-semibold text-green-500 uppercase tracking-wider mb-2">✨ 用户收获</label>
                <p className="text-gray-700 leading-relaxed">{result.userTakeaway}</p>
              </div>
            )}

            {result.tags?.length > 0 && (
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">推荐标签</label>
                <div className="flex flex-wrap gap-2">
                  {result.tags.map((tag: string) => (
                    <span key={tag} className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 cursor-pointer transition-colors">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => {
                localStorage.setItem('draft', JSON.stringify(result));
                navigate('/publish');
              }}
              className="w-full py-3.5 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors shadow-sm"
            >
              确认并发布
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
