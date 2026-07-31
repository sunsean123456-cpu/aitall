import { Router } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const router = Router();

const DASHSCOPE_API_KEY = process.env.DASHSCOPE_API_KEY;
const DASHSCOPE_URL = 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions';

// AI organize endpoint
router.post('/organize', async (req, res) => {
  try {
    const { chatHistory, originalQuestion } = req.body;

    if (!DASHSCOPE_API_KEY) {
      return res.status(500).json({ error: 'AI service not configured' });
    }

    const messages = [
      {
        role: 'system',
        content: '你是一个对话整理助手。根据用户的对话内容，提取出标题、问题、AI洞察、用户收获、标签和分类。返回JSON格式。',
      },
      {
        role: 'user',
        content: `请整理以下对话：\n\n问题：${originalQuestion || '无'}\n\n对话内容：${JSON.stringify(chatHistory || [])}`,
      },
    ];

    const response = await fetch(DASHSCOPE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DASHSCOPE_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'qwen-plus',
        messages,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('DashScope error:', errText);
      return res.status(500).json({ error: 'AI service error', details: errText });
    }

    const data = await response.json() as any;
    const content = data.choices?.[0]?.message?.content || '';

    // Try to parse JSON from response
    let result;
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      result = jsonMatch ? JSON.parse(jsonMatch[0]) : { content };
    } catch {
      result = { content };
    }

    res.json({
      title: result.title || originalQuestion?.substring(0, 50) || 'AI 整理',
      question: result.question || originalQuestion || '',
      aiInsight: result.aiInsight || result.ai_insight || content,
      userTakeaway: result.userTakeaway || result.user_takeaway || '',
      tags: result.tags || ['ai-generated'],
      category: result.category || 'general',
    });
  } catch (err: any) {
    console.error('AI organize error:', err);
    res.status(500).json({ error: err.message });
  }
});

// AI chat endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!DASHSCOPE_API_KEY) {
      return res.status(500).json({ error: 'AI service not configured' });
    }

    const messages = [
      { role: 'system', content: '你是AI说平台的智能助手，帮助用户整理思路、提供建议。回复简洁有洞察。' },
      ...history.map((h: any) => ({ role: h.role || 'user', content: h.content })),
      { role: 'user', content: message },
    ];

    const response = await fetch(DASHSCOPE_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DASHSCOPE_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'qwen-plus',
        messages,
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      return res.status(500).json({ error: 'AI service error', details: errText });
    }

    const data = await response.json() as any;
    const reply = data.choices?.[0]?.message?.content || '抱歉，暂时无法回复。';

    res.json({ reply });
  } catch (err: any) {
    console.error('AI chat error:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
