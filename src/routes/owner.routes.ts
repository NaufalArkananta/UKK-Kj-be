import { Router } from "express";
import { registerOwner } from "../controllers/owner.controller";
import { validate } from "../middlewares/validate.middleware";
import { registerOwnerSchema } from "../validations/owner.validation";
import { authMiddleware } from "../middlewares/auth.middleware";
import { authorizeRoles } from "../middlewares/role.middleware";
import { facilitySchema, facilityUpdateSchema } from "../validations/facility.validation";
import { addFacility, deleteFacility, updateFacility } from "../controllers/facility.controller";
import { addKosSchema, updateKosSchema } from "../validations/kos.validation";
import { addKosWithImages, deleteKos, updateKos } from "../controllers/kos.controller";
import { AddReply, deleteReply, updateReply } from "../controllers/review.controller";
import { deleteReplySchema, updateReplySchema } from "../validations/review.validation";

const router = Router();

// Endpoint khusus registrasi owner
router.post("/register",authMiddleware, validate(registerOwnerSchema), registerOwner);

// Facility routes for OWNER role
router.post("/facility/add", authMiddleware, authorizeRoles("OWNER"), validate(facilitySchema), addFacility);
router.put("/facility/update/:id", authMiddleware, authorizeRoles("OWNER"), validate(facilityUpdateSchema), updateFacility);
router.delete("/facility/delete/:id", authMiddleware, authorizeRoles("OWNER"), deleteFacility);

// Kos routes for OWNER role
router.post("/kos/add",authMiddleware, authorizeRoles("OWNER"), validate(addKosSchema), addKosWithImages);
router.put("/kos/update/:id",authMiddleware, authorizeRoles("OWNER"), validate(updateKosSchema),updateKos)
router.delete("/kos/delete/:id",authMiddleware, authorizeRoles("OWNER"), deleteKos)

// Reply to review routes for OWNER role
router.post("/review/kos/reply", authMiddleware, authorizeRoles("OWNER"), AddReply);
router.put("/review/kos/reply/update", authMiddleware, authorizeRoles("OWNER"), validate(updateReplySchema), updateReply);
router.delete("/review/kos/reply/delete", authMiddleware, authorizeRoles("OWNER"), validate(deleteReplySchema), deleteReply);

export default router;
