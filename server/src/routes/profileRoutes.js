
import express from "express";

import {
  getProfile,
  updateProfile,
} from "../controllers/profileController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC ROUTE - anyone can view the portfolio profile
router.get("/", getProfile);

// ADMIN ROUTE - authentication required
router.put("/", protectAdmin, updateProfile);

export default router;
