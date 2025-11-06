import express from "express";
import { getAboutInfo, saveAbout } from "../controller/aboutController.js";

const router = express.Router();

router.post("/", saveAbout);

router.get("/", getAboutInfo);

export default router;
