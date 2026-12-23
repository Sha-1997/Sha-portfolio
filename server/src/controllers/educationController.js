
import { prisma } from "../config/prisma.js";

const validateEducation = (data) => {
  const {
    institution,
    degree,
    startDate,
    endDate,
    current,
    sortOrder,
  } = data;

  if (
    typeof institution !== "string" ||
    !institution.trim() ||
    typeof degree !== "string" ||
    !degree.trim() ||
    !startDate
  ) {
    return "Institution, degree and start date are required.";
  }

  if (current !== undefined && typeof current !== "boolean") {
    return "Current must be true or false.";
  }

  const start = new Date(startDate);

  if (Number.isNaN(start.getTime())) {
    return "Invalid start date.";
  }

  if (current === true && endDate) {
    return "End date must be empty for current education.";
  }

  if (endDate) {
    const end = new Date(endDate);

    if (Number.isNaN(end.getTime())) {
      return "Invalid end date.";
    }

    if (end < start) {
      return "End date cannot be earlier than start date.";
    }
  }

  if (
    sortOrder !== undefined &&
    (!Number.isInteger(Number(sortOrder)) || Number(sortOrder) < 0)
  ) {
    return "Sort order must be a non-negative number.";
  }

  return null;
};


// GET published education (public portfolio)
export const getPublicEducation = async (req, res) => {
  try {
    const education = await prisma.education.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { startDate: "desc" },
      ],
    });

    res.status(200).json({
      success: true,
      data: education,
    });
  } catch (error) {
    console.error("Get education error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve education records.",
    });
  }
};


// GET all education records
export const getEducation = async (req, res) => {
  try {
    const education = await prisma.education.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { startDate: "desc" },
      ],
    });

    res.status(200).json({
      success: true,
      data: education,
    });
  } catch (error) {
    console.error("Get education error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve education records.",
    });
  }
};

// GET education by ID
export const getEducationById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid education ID.",
      });
    }

    const education = await prisma.education.findUnique({
      where: { id },
    });

    if (!education) {
      return res.status(404).json({
        success: false,
        message: "Education record not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: education,
    });
  } catch (error) {
    console.error("Get education by ID error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve education record.",
    });
  }
};

// CREATE education
export const createEducation = async (req, res) => {
  try {
    const validationError = validateEducation(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const {
      institution,
      degree,
      fieldOfStudy,
      location,
      startDate,
      endDate,
      current,
      grade,
      description,
      sortOrder,
    } = req.body;

    const education = await prisma.education.create({
      data: {
        institution: institution.trim(),
        degree: degree.trim(),
        fieldOfStudy: fieldOfStudy?.trim() || null,
        location: location?.trim() || null,
        startDate: new Date(startDate),
        endDate: current || !endDate ? null : new Date(endDate),
        current: current ?? false,
        grade: grade?.trim() || null,
        description: description?.trim() || null,
        sortOrder: Number(sortOrder) || 0,
      },
    });

    res.status(201).json({
      success: true,
      message: "Education added successfully.",
      data: education,
    });
  } catch (error) {
    console.error("Create education error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to create education record.",
    });
  }
};

// UPDATE education
export const updateEducation = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid education ID.",
      });
    }

    const existing = await prisma.education.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Education record not found.",
      });
    }

    const validationError = validateEducation(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const {
      institution,
      degree,
      fieldOfStudy,
      location,
      startDate,
      endDate,
      current,
      grade,
      description,
      sortOrder,
    } = req.body;

    const education = await prisma.education.update({
      where: { id },
      data: {
        institution: institution.trim(),
        degree: degree.trim(),
        fieldOfStudy: fieldOfStudy?.trim() || null,
        location: location?.trim() || null,
        startDate: new Date(startDate),
        endDate: current || !endDate ? null : new Date(endDate),
        current: current ?? false,
        grade: grade?.trim() || null,
        description: description?.trim() || null,
        sortOrder: Number(sortOrder) || 0,
      },
    });

    res.status(200).json({
      success: true,
      message: "Education updated successfully.",
      data: education,
    });
  } catch (error) {
    console.error("Update education error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to update education record.",
    });
  }
};

// DELETE education
export const deleteEducation = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid education ID.",
      });
    }

    await prisma.education.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      message: "Education deleted successfully.",
    });
  } catch (error) {
    console.error("Delete education error:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Education record not found.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to delete education record.",
    });
  }
};
