import express from "express";
import {
  createEducationInformation,
  getEducationInformation,
} from "../controller/educationController.js";

const router = express.Router();

router.post("/", createEducationInformation);

router.get("/", getEducationInformation);

export default router;
