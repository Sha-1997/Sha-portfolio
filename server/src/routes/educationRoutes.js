
import express from "express";

import {
  getPublicEducation,
  getEducation,
  getEducationById,
  createEducation,
  updateEducation,
  deleteEducation,
} from "../controllers/educationController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC ROUTE - no admin login required
router.get("/public", getPublicEducation);

// All education routes require admin authentication
router.use(protectAdmin);

router.get("/", getEducation);
router.get("/:id", getEducationById);
router.post("/", createEducation);
router.put("/:id", updateEducation);
router.delete("/:id", deleteEducation);

export default router;

