import express from "express";
import { createSkill, getSkill } from "../controller/skillController.js";

const router = express.Router();

router.post("/", createSkill);

router.get("/", getSkill);

export default router;
