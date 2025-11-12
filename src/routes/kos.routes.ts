import { Router } from "express";
import { showAllkos, showKosByGender, showKosById } from "../controllers/kos.controller";

const router = Router();
// Public Kos routes
router.get("/kos/", showAllkos)
router.get("/kos/:gender", showKosByGender)
router.get("/kos/detail/:id", showKosById)

export default router;
