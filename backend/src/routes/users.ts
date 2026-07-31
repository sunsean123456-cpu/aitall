import { Router } from 'express';
import prisma from '../lib/prisma';
import { verifyToken } from '../lib/jwt';

const router = Router();

// Get user by id
router.get('/:id', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: { id: true, email: true, nickname: true, avatar: true, bio: true, level: true, createdAt: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get user posts
router.get('/user/:userId', async (req, res) => {
  try {
    const { page = '1', limit = '10' } = req.query;
    const posts = await prisma.post.findMany({
      where: { authorId: req.params.userId },
      include: { author: true },
      orderBy: { createdAt: 'desc' },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
    });
    const total = await prisma.post.count({ where: { authorId: req.params.userId } });
    res.json({ data: posts, pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Follow user
router.post('/:id/follow', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const targetId = req.params.id;
    if (userId === targetId) return res.status(400).json({ error: 'Cannot follow yourself' });

    const existing = await prisma.follow.findUnique({ where: { followerId_followingId: { followerId: userId, followingId: targetId } } });
    if (existing) {
      await prisma.follow.delete({ where: { id: existing.id } });
      res.json({ following: false });
    } else {
      await prisma.follow.create({ data: { followerId: userId, followingId: targetId } });
      res.json({ following: true });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
