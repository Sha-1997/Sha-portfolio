import express from "express";

import {
  getCertifications,
  getCertificationById,
  createCertification,
  updateCertification,
  deleteCertification,
} from "../controllers/certificationController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// All certification routes require admin authentication
router.use(protectAdmin);

router.get("/", getCertifications);
router.get("/:id", getCertificationById);
router.post("/", createCertification);
router.put("/:id", updateCertification);
router.delete("/:id", deleteCertification);

export default router;