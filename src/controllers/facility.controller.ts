import { Request, Response } from 'express';
import { prisma } from '../prismaClient';

export const addFacility = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const { kos_id, name } = req.body;

    const kos = await prisma.kos.findUnique({ where: { id: kos_id } });
    if (!kos) return res.status(404).json({ message: 'Kos not found' });
    if (kos.userId !== user.id) return res.status(403).json({ message: 'Forbidden' });

    const facility = await prisma.facility.create({ data: { kosId: kos_id, name } });
    res.json({ data: facility });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const listFacility = async (req: Request, res: Response) => {
  const kosId = Number(req.params.id);
  const facilities = await prisma.facility.findMany({ where: { kosId } });
  res.json({ data: facilities });
};

export const updateFacility = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const id = Number(req.params.id);
    const { name } = req.body;

    const facility = await prisma.facility.findUnique({ where: { id } });
    if (!facility) return res.status(404).json({ message: 'Not found' });

    const kos = await prisma.kos.findUnique({ where: { id: facility.kosId } });
    if (!kos || kos.userId !== user.id) return res.status(403).json({ message: 'Forbidden' });

    const updated = await prisma.facility.update({ where: { id }, data: { name } });
    res.json({ data: updated });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteFacility = async (req: Request, res: Response) => {
  try {
    const user = (req as any).user;
    const id = Number(req.params.id);

    const facility = await prisma.facility.findUnique({ where: { id } });
    if (!facility) return res.status(404).json({ message: 'Not found' });

    const kos = await prisma.kos.findUnique({ where: { id: facility.kosId } });
    if (!kos || kos.userId !== user.id) return res.status(403).json({ message: 'Forbidden' });

    await prisma.facility.delete({ where: { id } });
    res.json({ message: 'Deleted' });
  } catch (err: any) {
    res.status(500).json({ message: err.message });
  }
};