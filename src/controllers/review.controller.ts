import { Request, Response } from 'express';
import { prisma } from '../prismaClient';


export const addReview = async (req: Request, res: Response) => {
try {
const user = (req as any).user;
const { kos_id, review } = req.body;


const kos = await prisma.kos.findUnique({ where: { id: kos_id } });
if (!kos) return res.status(404).json({ message: 'Kos not found' });


const newReview = await prisma.review.create({
data: { userId: user.id, kosId: kos_id, review }
});


return res.json({ data: newReview });
} catch (err: any) {
res.status(500).json({ message: err.message });
}
};


export const getReviews = async (req: Request, res: Response) => {
const kosId = Number(req.params.id);
const reviews = await prisma.review.findMany({
where: { kosId },
include: { user: { select: { name: true } } }
});
res.json({ data: reviews });
};


export const deleteReview = async (req: Request, res: Response) => {
try {
const user = (req as any).user;
const id = Number(req.params.id);


const review = await prisma.review.findUnique({ where: { id } });
if (!review) return res.status(404).json({ message: 'Not found' });
if (review.userId !== user.id) return res.status(403).json({ message: 'Forbidden' });


await prisma.review.delete({ where: { id } });
res.json({ message: 'Deleted' });
} catch (err: any) {
res.status(500).json({ message: err.message });
}
};