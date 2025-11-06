import express from "express";
import aboutRoutes from "./aboutRoute.js";
import educationRoutes from "./educationRoute.js";
import projectRoutes from "./projectRoute.js";
import skillRoutes from "./skillRoute.js";
import userRoutes from "./userRoute.js";
const router = express.Router();

router.use("/user", userRoutes);

router.use("/about", aboutRoutes);

router.use("/skill", skillRoutes);

router.use("/education", educationRoutes);

router.use("/project", projectRoutes);

export default router;
