
import express from "express";

import {
  createMessage,
  getMessages,
  getMessageById,
  updateMessageStatus,
  deleteMessage,
} from "../controllers/contactMessageController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC: Submit a contact message
router.post("/", createMessage);

// All routes below require admin authentication
router.use(protectAdmin);

router.get("/", getMessages);
router.get("/:id", getMessageById);
router.patch("/:id/status", updateMessageStatus);
router.delete("/:id", deleteMessage);

export default router;
