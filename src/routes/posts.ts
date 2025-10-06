import express from 'express';
import { prisma } from '../prisma';
import { z } from 'zod';

const router = express.Router();

const postSchema = z.object({
  title: z.string(),
  content: z.string(),
  userId: z.number()
});

router.get('/', async (req, res) => {
  const posts = await prisma.post.findMany({ include: { user: true, comments: true } });
  res.json(posts);
});

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const post = await prisma.post.findUnique({ where: { id }, include: { user: true, comments: true } });
  res.json(post);
});

router.post('/', async (req, res) => {
  const data = postSchema.parse(req.body);
  const post = await prisma.post.create({ data });
  res.json(post);
});

router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const data = postSchema.partial().parse(req.body);
  const post = await prisma.post.update({ where: { id }, data });
  res.json(post);
});

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.post.delete({ where: { id } });
  res.json({ message: 'Post deletado' });
});

export default router;