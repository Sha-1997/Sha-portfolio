import express from "express";
import rateLimit from "express-rate-limit";

import { createVisit, getVisits } from "../controllers/visitorController.js";
import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

const visitLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
});

// PUBLIC: record a page visit
router.post("/", visitLimiter, createVisit);

// ADMIN: view visitor logs
router.get("/", protectAdmin, getVisits);

export default router;
