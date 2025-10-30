import { Request, Response } from 'express';
import { prisma } from '../prismaClient';


export const createBooking = async (req: Request, res: Response) => {
try {
const user = (req as any).user;
const { kos_id, start_date, end_date } = req.body;


const kos = await prisma.kos.findUnique({ where: { id: kos_id } });
if (!kos) return res.status(404).json({ message: 'Kos not found' });


const newBooking = await prisma.booking.create({
data: {
userId: user.id,
kosId: kos_id,
startDate: new Date(start_date),
endDate: new Date(end_date)
}
});


return res.json({ data: newBooking });
} catch (err: any) {
res.status(500).json({ message: err.message });
}
};


export const listBookings = async (req: Request, res: Response) => {
const user = (req as any).user;
const bookings = await prisma.booking.findMany({
where: { userId: user.id },
include: { kos: true }
});
res.json({ data: bookings });
};