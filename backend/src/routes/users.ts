import { Router } from 'express';
import prisma from '../lib/prisma';
import { verifyToken } from '../lib/jwt';

const router = Router();

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, nickname: true, avatar: true, bio: true, level: true, createdAt: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Update current user
router.put('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const { nickname, avatar, bio } = req.body;
    const user = await prisma.user.update({
      where: { id: userId },
      data: { nickname, avatar, bio },
      select: { id: true, email: true, nickname: true, avatar: true, bio: true, level: true, createdAt: true },
    });
    res.json(user);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get user stats
router.get('/me/stats', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    
    const [postsCount, followersCount, followingCount, likesCount, collectionsCount] = await Promise.all([
      prisma.post.count({ where: { authorId: userId } }),
      prisma.follow.count({ where: { followerId: userId } }),
      prisma.follow.count({ where: { followingId: userId } }),
      prisma.like.count({ where: { userId } }),
      prisma.collection.count({ where: { userId } }),
    ]);
    
    res.json({ postsCount, followersCount, followingCount, likesCount, collectionsCount });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get user liked posts
router.get('/me/likes', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const { page = '1', limit = '10' } = req.query;
    
    const likes = await prisma.like.findMany({
      where: { userId },
      include: { post: { include: { author: true } } },
      orderBy: { createdAt: 'desc' },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
    });
    const posts = likes.map(l => l.post);
    res.json({ data: posts });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get user collected posts
router.get('/me/collections', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const { page = '1', limit = '10' } = req.query;
    
    const collections = await prisma.collection.findMany({
      where: { userId },
      include: { post: { include: { author: true } } },
      orderBy: { createdAt: 'desc' },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
    });
    const posts = collections.map(c => c.post);
    res.json({ data: posts });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get user by id
router.get('/:id', async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: { id: true, nickname: true, avatar: true, bio: true, level: true, createdAt: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const [postsCount, followersCount, followingCount] = await Promise.all([
      prisma.post.count({ where: { authorId: user.id } }),
      prisma.follow.count({ where: { followerId: user.id } }),
      prisma.follow.count({ where: { followingId: user.id } }),
    ]);
    
    res.json({ ...user, postsCount, followersCount, followingCount });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get user posts
router.get('/:id/posts', async (req, res) => {
  try {
    const { page = '1', limit = '10' } = req.query;
    const posts = await prisma.post.findMany({
      where: { authorId: req.params.id },
      include: { author: true },
      orderBy: { createdAt: 'desc' },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
    });
    const total = await prisma.post.count({ where: { authorId: req.params.id } });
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

// Check if following
router.get('/:id/following', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.json({ following: false });
    const { userId } = verifyToken(token);
    const existing = await prisma.follow.findUnique({ where: { followerId_followingId: { followerId: userId, followingId: req.params.id } } });
    res.json({ following: !!existing });
  } catch (err: any) {
    res.json({ following: false });
  }
});

export default router;
