import { Router } from 'express';
import { addReview, getReviews, deleteReview } from '../controllers/review.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validator';
import { createReviewSchema } from '../validations/review.validation';


const router = Router();


router.get('/:id', getReviews);
router.post('/', authMiddleware(['SOCIETY']), validate(createReviewSchema), addReview);
router.delete('/:id', authMiddleware(['SOCIETY']), deleteReview);


export default router;