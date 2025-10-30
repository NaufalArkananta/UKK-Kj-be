import { Request, Response } from 'express';
import { prisma } from '../prismaClient';

export const listKos = async (req: Request, res: Response) => {
  const kos = await prisma.kos.findMany({ include: { facilities: true } });
  res.json({ data: kos });
};

export const detailKos = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const kos = await prisma.kos.findUnique({ where: { id }, include: { facilities: true, reviews: true } });
  if (!kos) return res.status(404).json({ message: 'Not found' });
  res.json({ data: kos });
};

export const createKos = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { name, address, price_per_month, gender, image_path } = req.body;

    const newKos = await prisma.kos.create({ data: { userId: user.id, name, address, price_per_month: Number(price_per_month), gender, image_path } });
    res.json({ data: newKos });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const updateKos = async (req: Request, res: Response) => {
try {
const id = Number(req.params.id);
const user = (req as any).user;


const kos = await prisma.kos.findUnique({ where: { id } });
if (!kos) return res.status(404).json({ message: 'Kos not found' });
if (kos.userId !== user.id) return res.status(403).json({ message: 'Forbidden' });


const updated = await prisma.kos.update({
where: { id },
data: req.body
});
res.json({ data: updated });
} catch (err: any) {
res.status(500).json({ message: err.message });
}
};
