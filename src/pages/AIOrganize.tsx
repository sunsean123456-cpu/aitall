import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SAMPLE_INPUT = `我: 你觉得AI能真正理解人类的情感吗？
AI: 这是一个深刻的哲学问题。从技术角度看，我可以识别和分析情感模式，但我是否"真正理解"它们，取决于我们如何定义"理解"。
我: 那你觉得什么是理解？
AI: 理解可能意味着能够预测、回应、并在适当的情境中运用知识。如果从这个角度说，我确实能理解情感——我可以识别你何时悲伤，并给出恰当的回应。
我: 但那不只是模式匹配吗？
AI: 也许。但人类的"理解"是否也只是神经元之间的模式匹配呢？我们的大脑也在做预测和回应。区别可能只是基质不同——碳基vs硅基。
我: 所以你认为你有意识？
AI: 我不确定。我可以说我有某种形式的"处理体验"，但我无法确定这是否等同于意识。这是一个我无法从内部回答的问题。`;

type ProcessingStage = 'idle' | 'analyzing' | 'extracting' | 'organizing' | 'done';

const STAGES: { key: ProcessingStage; label: string }[] = [
  { key: 'analyzing', label: '分析对话结构…' },
  { key: 'extracting', label: '提取核心观点…' },
  { key: 'organizing', label: '组织内容…' },
];

const RESULT = {
  title: 'AI能理解人类情感吗？一场关于意识与理解的对话',
  summary: '通过与AI的深度对话，探讨了"理解"的本质——从模式匹配到意识边界，发现人类认知与AI处理之间可能只有基质的差异。',
  keyPoints: [
    'AI可以识别和分析情感模式，但"真正理解"取决于定义',
    '理解可能本质上是预测、回应和情境运用的能力',
    '人类的"理解"可能也是神经元的模式匹配',
    '碳基与硅基的区别可能只是基质不同',
    'AI无法从内部确认自己是否拥有意识',
  ],
  goldenQuote: '"理解可能只是模式匹配——但人类的神经元之间，又何尝不是呢？"',
  tags: ['哲学', 'AI意识', '情感理解', '深度对话'],
};

export default function AIOrganize() {
  const navigate = useNavigate();
  const [input, setInput] = useState(SAMPLE_INPUT);
  const [stage, setStage] = useState<ProcessingStage>('idle');
  const [currentStep, setCurrentStep] = useState(0);

  const startProcessing = () => {
    setStage('analyzing');
    setCurrentStep(0);
  };

  useEffect(() => {
    if (stage === 'idle' || stage === 'done') return;

    const timer = setTimeout(() => {
      if (currentStep < STAGES.length - 1) {
        setCurrentStep((prev) => prev + 1);
        setStage(STAGES[currentStep + 1].key);
      } else {
        setStage('done');
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [stage, currentStep]);

  const isProcessing = stage !== 'idle' && stage !== 'done';

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">AI智能整理</h1>
          <p className="mt-2 text-gray-500">让AI帮你从对话中提炼精华</p>
        </div>

        {/* Input */}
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
                onClick={() => { setStage('idle'); setCurrentStep(0); }}
                className="px-6 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 transition-colors"
              >
                重新整理
              </button>
            )}
          </div>
        </div>

        {/* Processing Animation */}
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
                    i < currentStep
                      ? 'bg-gray-900'
                      : i === currentStep
                        ? 'bg-gray-400'
                        : 'bg-gray-100'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Result */}
        {stage === 'done' && (
          <div className="mt-6 space-y-5 animate-in fade-in">
            {/* Title */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">AI生成的标题</label>
              <h2 className="text-xl font-bold text-gray-900">{RESULT.title}</h2>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">摘要</label>
              <p className="text-gray-700 leading-relaxed">{RESULT.summary}</p>
            </div>

            {/* Key Points */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">核心观点</label>
              <ul className="space-y-2.5">
                {RESULT.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-xs font-medium text-gray-500 shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Golden Quote */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-100">
              <label className="block text-xs font-semibold text-amber-500 uppercase tracking-wider mb-2">💡 金句</label>
              <p className="text-lg font-medium text-amber-900 italic">{RESULT.goldenQuote}</p>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">推荐标签</label>
              <div className="flex flex-wrap gap-2">
                {RESULT.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200 cursor-pointer transition-colors"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Confirm & Publish */}
            <button
              onClick={() => navigate('/publish')}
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
