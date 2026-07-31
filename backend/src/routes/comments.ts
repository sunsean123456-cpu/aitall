import { Router } from 'express';
import prisma from '../lib/prisma';
import { verifyToken } from '../lib/jwt';

const router = Router();

// Create comment
router.post('/', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const { postId, content } = req.body;
    const comment = await prisma.comment.create({
      data: { content, authorId: userId, postId },
      include: { author: true },
    });
    await prisma.post.update({ where: { id: postId }, data: { commentsCount: { increment: 1 } } });
    res.json(comment);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get comments by post
router.get('/post/:postId', async (req, res) => {
  try {
    const { page = '1', limit = '20' } = req.query;
    const comments = await prisma.comment.findMany({
      where: { postId: req.params.postId },
      include: { author: true },
      orderBy: { createdAt: 'desc' },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
    });
    res.json(comments);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Delete comment
router.delete('/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const comment = await prisma.comment.findUnique({ where: { id: req.params.id } });
    if (!comment || comment.authorId !== userId) return res.status(403).json({ error: 'Not authorized' });
    await prisma.comment.delete({ where: { id: req.params.id } });
    await prisma.post.update({ where: { id: comment.postId }, data: { commentsCount: { decrement: 1 } } });
    res.json({ message: 'Deleted' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
