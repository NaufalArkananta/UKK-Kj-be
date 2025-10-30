import { Router } from 'express';
import authRoutes from './auth.routes';
import kosRoutes from './kos.routes';
import bookingRoutes from './booking.routes';
import reviewRoutes from './review.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/kos', kosRoutes);

router.use('/booking', bookingRoutes);
router.use('/review', reviewRoutes);


export default router;