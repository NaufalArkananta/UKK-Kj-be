import { validate } from '../middlewares/validator';
import { createKosSchema } from '../validations/kos.validation';
import { updateKosSchema } from '../validations/kos.validation';
import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.middleware';
import { createKos, listKos, detailKos, updateKos } from '../controllers/kos.controller';

const router = Router();

router.get('/', listKos);
router.get('/:id', detailKos);
router.post('/', authMiddleware(['OWNER']), createKos);


router.post('/', authMiddleware(['OWNER']), validate(createKosSchema), createKos);


router.put('/:id', authMiddleware(['OWNER']), validate(updateKosSchema), updateKos);
export default router;