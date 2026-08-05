import { Router } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../lib/prisma';
import { signToken, verifyToken } from '../lib/jwt';

const router = Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, nickname } = req.body;

    // Validation
    if (!email || !password || !nickname) {
      return res.status(400).json({ error: '请填写所有必填项' });
    }
    if (nickname.length < 2 || nickname.length > 20) {
      return res.status(400).json({ error: '昵称长度需在 2-20 个字符之间' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: '密码长度至少 6 位' });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) return res.status(400).json({ error: '该邮箱已注册，请直接登录' });

    // Check nickname uniqueness
    const existingNickname = await prisma.user.findFirst({ where: { nickname } });
    if (existingNickname) return res.status(400).json({ error: '该昵称已被使用，请换一个' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, nickname, provider: 'email' },
    });

    const token = signToken({ userId: user.id, email: user.email });
    res.json({ token, user: { id: user.id, email: user.email, nickname: user.nickname, level: user.level } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.password) return res.status(401).json({ error: '邮箱或密码错误' });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: '邮箱或密码错误' });

    const token = signToken({ userId: user.id, email: user.email });
    res.json({ token, user: { id: user.id, email: user.email, nickname: user.nickname, avatar: user.avatar, level: user.level } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Google login
router.post('/google', async (req, res) => {
  try {
    const { email, name, googleId } = req.body;
    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({
        data: { email, nickname: name, provider: 'google', providerId: googleId },
      });
    }
    const token = signToken({ userId: user.id, email: user.email });
    res.json({ token, user: { id: user.id, email: user.email, nickname: user.nickname, level: user.level } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Apple login
router.post('/apple', async (req, res) => {
  try {
    const { email, name, appleId } = req.body;
    let user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      user = await prisma.user.create({
        data: { email, nickname: name, provider: 'apple', providerId: appleId },
      });
    }
    const token = signToken({ userId: user.id, email: user.email });
    res.json({ token, user: { id: user.id, email: user.email, nickname: user.nickname, level: user.level } });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

// Get current user
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'No token' });
    const payload = verifyToken(token);
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ id: user.id, email: user.email, nickname: user.nickname, avatar: user.avatar, bio: user.bio, level: user.level });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
