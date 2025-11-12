import { Router } from "express";
import { listFacilitiesByKos } from "../controllers/facility.controller";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// router.post("/add", authMiddleware, authorizeRoles("OWNER"), validate(facilitySchema), addFacility);
router.get("/facility/:kosId", authMiddleware, listFacilitiesByKos);

export default router;
