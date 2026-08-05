import { Router } from 'express';
import prisma from '../lib/prisma';
import { verifyToken } from '../lib/jwt';

const router = Router();

// Get trending tags
router.get('/tags/trending', async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      select: { tags: true },
      orderBy: { likesCount: 'desc' },
      take: 50,
    });
    const tagCounts: Record<string, number> = {};
    posts.forEach((p) => {
      (p.tags as string[]).forEach((tag) => {
        tagCounts[tag] = (tagCounts[tag] || 0) + 1;
      });
    });
    const trending = Object.entries(tagCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 20)
      .map(([name, count]) => ({ name, count }));
    res.json(trending);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get trending/hot posts
router.get('/trending', async (req, res) => {
  try {
    const { limit = '15' } = req.query;
    const posts = await prisma.post.findMany({
      include: { author: true },
      orderBy: { likesCount: 'desc' },
      take: Number(limit),
    });
    res.json(posts);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get all posts
router.get('/', async (req, res) => {
  try {
    const { category, page = '1', limit = '10', search } = req.query;
    const where: any = {};
    if (category && category !== '全部') {
      where.category = category as string;
    }
    if (search) {
      where.OR = [
        { title: { contains: search as string, mode: 'insensitive' } },
        { question: { contains: search as string, mode: 'insensitive' } },
      ];
    }
    const posts = await prisma.post.findMany({
      where,
      include: { author: true },
      orderBy: { createdAt: 'desc' },
      skip: (Number(page) - 1) * Number(limit),
      take: Number(limit),
    });
    const total = await prisma.post.count({ where });
    res.json({ data: posts, pagination: { page: Number(page), limit: Number(limit), total, totalPages: Math.ceil(total / Number(limit)) } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get post by id
router.get('/:id', async (req, res) => {
  try {
    const post = await prisma.post.findUnique({
      where: { id: req.params.id },
      include: { author: true, comments: { include: { author: true }, orderBy: { createdAt: 'desc' } } },
    });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Create post
router.post('/', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const { title, question, aiInsight, userTakeaway, tags, category, chatHistory, imageUrl } = req.body;
    if (!title?.trim() || !question?.trim()) {
      return res.status(400).json({ error: '标题和问题不能为空' });
    }
    const post = await prisma.post.create({
      data: { title, question, aiInsight: aiInsight || '', userTakeaway: userTakeaway || '', tags: tags || [], category: category || '其他', chatHistory: chatHistory || undefined, imageUrl, authorId: userId },
      include: { author: true },
    });
    res.json(post);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Update post
router.put('/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const post = await prisma.post.findUnique({ where: { id: req.params.id } });
    if (!post || post.authorId !== userId) return res.status(403).json({ error: 'Not authorized' });
    const updated = await prisma.post.update({
      where: { id: req.params.id },
      data: req.body,
      include: { author: true },
    });
    res.json(updated);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Delete post
router.delete('/:id', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const post = await prisma.post.findUnique({ where: { id: req.params.id } });
    if (!post || post.authorId !== userId) return res.status(403).json({ error: 'Not authorized' });
    await prisma.post.delete({ where: { id: req.params.id } });
    res.json({ message: 'Deleted' });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Like post
router.post('/:id/like', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const existing = await prisma.like.findUnique({ where: { userId_postId: { userId, postId: req.params.id } } });
    if (existing) {
      await prisma.like.delete({ where: { id: existing.id } });
      await prisma.post.update({ where: { id: req.params.id }, data: { likesCount: { decrement: 1 } } });
      res.json({ liked: false });
    } else {
      await prisma.like.create({ data: { userId, postId: req.params.id } });
      await prisma.post.update({ where: { id: req.params.id }, data: { likesCount: { increment: 1 } } });
      res.json({ liked: true });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Collect post
router.post('/:id/collection', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const { userId } = verifyToken(token);
    const existing = await prisma.collection.findUnique({ where: { userId_postId: { userId, postId: req.params.id } } });
    if (existing) {
      await prisma.collection.delete({ where: { id: existing.id } });
      await prisma.post.update({ where: { id: req.params.id }, data: { collectionsCount: { decrement: 1 } } });
      res.json({ collected: false });
    } else {
      await prisma.collection.create({ data: { userId, postId: req.params.id } });
      await prisma.post.update({ where: { id: req.params.id }, data: { collectionsCount: { increment: 1 } } });
      res.json({ collected: true });
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
