import { Router } from 'express';

const router = Router();

// AI organize endpoint - placeholder for now
router.post('/organize', async (req, res) => {
  try {
    const { chatHistory, originalQuestion } = req.body;
    
    // TODO: Integrate with actual AI service
    // For now, return a simple summary
    const summary = {
      title: originalQuestion ? originalQuestion.substring(0, 50) : 'AI Summary',
      question: originalQuestion || 'No question provided',
      aiInsight: 'AI insights will be integrated once the AI service is configured.',
      userTakeaway: 'Key takeaway from the conversation.',
      tags: ['ai-generated'],
      category: 'general',
    };
    
    res.json(summary);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
