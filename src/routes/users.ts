import express from 'express';
import { prisma } from '../prisma';
import { z } from 'zod';

const router = express.Router();

const userSchema = z.object({
  name: z.string(),
  email: z.string().email()
});

router.get('/', async (req, res) => {
  const users = await prisma.user.findMany({ include: { posts: true } });
  res.json(users);
});

router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const user = await prisma.user.findUnique({ where: { id }, include: { posts: true } });
  res.json(user);
});

router.post('/', async (req, res) => {
  const data = userSchema.parse(req.body);
  const user = await prisma.user.create({ data });
  res.json(user);
});

router.put('/:id', async (req, res) => {
  const id = Number(req.params.id);
  const data = userSchema.partial().parse(req.body);
  const user = await prisma.user.update({ where: { id }, data });
  res.json(user);
});

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.user.delete({ where: { id } });
  res.json({ message: 'Usuário deletado' });
});

export default router;