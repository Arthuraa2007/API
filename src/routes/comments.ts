import express from 'express';
import { prisma } from '../prisma';
import { z } from 'zod';

const router = express.Router();

const commentSchema = z.object({
  text: z.string(),
  postId: z.number(),
  userId: z.number()
});

router.get('/', async (req, res) => {
  const comments = await prisma.comment.findMany({ include: { user: true, post: true } });
  res.json(comments);
});

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const comment = await prisma.comment.findUnique({ where: { id }, include: { user: true, post: true } });
  res.json(comment);
});

router.post('/', async (req, res) => {
  const data = commentSchema.parse(req.body);
  const comment = await prisma.comment.create({ data });
  res.json(comment);
});

router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const data = commentSchema.partial().parse(req.body);
  const comment = await prisma.comment.update({ where: { id }, data });
  res.json(comment);
});

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.comment.delete({ where: { id } });
  res.json({ message: 'Comentário deletado' });
});

export default router;