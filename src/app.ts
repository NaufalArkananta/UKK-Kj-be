import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import ownerRoutes from "./routes/owner.routes";
import kosRoutes from "./routes/kos.routes";
import facilityRoutes from "./routes/facility.routes";
import reviewRoutes from "./routes/review.routes";

dotenv.config();

const app = express();
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/owner", ownerRoutes);
app.use("/api/user", kosRoutes);
app.use("/api/user", facilityRoutes);
app.use("/api/user", reviewRoutes);

export default app;
