import { Router } from 'express';
import { createBooking, listBookings } from '../controllers/booking.controller';
import { validate } from '../middlewares/validator';
import { createBookingSchema } from '../validations/booking.validation';


const router = Router();


router.post('/', authMiddleware(['SOCIETY']), validate(createBookingSchema), createBooking);
router.get('/', authMiddleware(['SOCIETY']), listBookings);


export default router;