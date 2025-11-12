import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { AddReview, deleteReview, GetReviewsByKosId, updateReview } from "../controllers/review.controller";
import { addReviewSchema, DeleteReviewSchema, UpdateReviewSchema } from "../validations/review.validation";
import { validate } from "../middlewares/validate.middleware";

const router = Router();

router.get('/reviews/kos/:kosId', authMiddleware, GetReviewsByKosId);
router.post('/reviews/kos/add', authMiddleware, validate(addReviewSchema), AddReview);
router.put('/reviews/kos/update', authMiddleware, validate(UpdateReviewSchema), updateReview);
router.delete('/reviews/kos/delete', authMiddleware, validate(DeleteReviewSchema), deleteReview);

export default router;
