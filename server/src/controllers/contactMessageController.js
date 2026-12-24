
import { prisma } from "../config/prisma.js";
import { sendContactNotification } from "../utils/mailer.js";

// GET all contact messages
export const getMessages = async (req, res) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json({
      success: true,
      data: messages,
    });
  } catch (error) {
    console.error("Get messages error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch messages",
    });
  }
};

// GET single contact message
export const getMessageById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID",
      });
    }

    const message = await prisma.contactMessage.findUnique({
      where: { id },
    });

    if (!message) {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(200).json({
      success: true,
      data: message,
    });
  } catch (error) {
    console.error("Get message error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch message",
    });
  }
};

// UPDATE read/unread status
export const updateMessageStatus = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { isRead } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID",
      });
    }

    if (typeof isRead !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isRead must be true or false",
      });
    }

    const message = await prisma.contactMessage.update({
      where: { id },
      data: { isRead },
    });

    res.status(200).json({
      success: true,
      message: "Message status updated",
      data: message,
    });
  } catch (error) {
    console.error("Update message status error:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update message status",
    });
  }
};

// DELETE contact message
export const deleteMessage = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid message ID",
      });
    }

    await prisma.contactMessage.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      message: "Message deleted successfully",
    });
  } catch (error) {
    console.error("Delete message error:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Message not found",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to delete message",
    });
  }
};


// CREATE a new contact message (public)
export const createMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all required fields",
      });
    }

    // Basic email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address",
      });
    }

    // Create message in database
    const newMessage = await prisma.contactMessage.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        message: message.trim(),
      },
    });

    // Email notification (fire-and-forget: never blocks or fails the response)
    sendContactNotification({
      name: newMessage.name,
      email: newMessage.email,
      subject: newMessage.subject,
      message: newMessage.message,
    }).catch((error) => {
      console.error("Contact email notification error:", error);
    });

    return res.status(201).json({
      success: true,
      message: "Your message has been sent successfully",
      data: {
        id: newMessage.id,
      },
    });
  } catch (error) {
    console.error("Create contact message error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send your message. Please try again.",
    });
  }
};
