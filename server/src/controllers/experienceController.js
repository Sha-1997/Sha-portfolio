import { prisma } from "../config/prisma.js";

export const getExperiences = async (req, res) => {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { startDate: "desc" },
      ],
    });

    res.json({ success: true, experiences });
  } catch (error) {
    console.error("Get experiences error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch experiences",
    });
  }
};

export const getExperienceById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid experience ID",
      });
    }

    const experience = await prisma.experience.findUnique({
      where: { id },
    });

    if (!experience) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    res.json({ success: true, experience });
  } catch (error) {
    console.error("Get experience error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch experience",
    });
  }
};

const validateDates = (startDate, endDate, current) => {
  const start = new Date(startDate);

  if (!startDate || Number.isNaN(start.getTime())) {
    return "A valid start date is required";
  }

  if (current && endDate) {
    return "Current employment cannot have an end date";
  }

  if (!current && endDate) {
    const end = new Date(endDate);

    if (Number.isNaN(end.getTime())) {
      return "Invalid end date";
    }

    if (end < start) {
      return "End date cannot be earlier than start date";
    }
  }

  return null;
};

export const createExperience = async (req, res) => {
  try {
    const {
      jobTitle,
      company,
      employmentType,
      location,
      startDate,
      endDate,
      current = false,
      description,
      sortOrder = 0,
    } = req.body;

    if (
      !jobTitle?.trim() ||
      !company?.trim() ||
      !description?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Job title, company and description are required",
      });
    }

    if (typeof current !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Current must be true or false",
      });
    }

    const dateError = validateDates(startDate, endDate, current);

    if (dateError) {
      return res.status(400).json({
        success: false,
        message: dateError,
      });
    }

    const numericOrder = Number(sortOrder);

    if (!Number.isInteger(numericOrder) || numericOrder < 0) {
      return res.status(400).json({
        success: false,
        message: "Sort order must be a non-negative integer",
      });
    }

    const experience = await prisma.experience.create({
      data: {
        jobTitle: jobTitle.trim(),
        company: company.trim(),
        employmentType: employmentType?.trim() || null,
        location: location?.trim() || null,
        startDate: new Date(startDate),
        endDate: current || !endDate ? null : new Date(endDate),
        current,
        description: description.trim(),
        sortOrder: numericOrder,
      },
    });

    res.status(201).json({
      success: true,
      message: "Experience created successfully",
      experience,
    });
  } catch (error) {
    console.error("Create experience error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to create experience",
    });
  }
};

export const updateExperience = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid experience ID",
      });
    }

    const existing = await prisma.experience.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    const {
      jobTitle,
      company,
      employmentType,
      location,
      startDate,
      endDate,
      current,
      description,
      sortOrder,
    } = req.body;

    const data = {
      jobTitle: jobTitle === undefined ? existing.jobTitle : jobTitle.trim(),
      company: company === undefined ? existing.company : company.trim(),
      employmentType:
        employmentType === undefined
          ? existing.employmentType
          : employmentType?.trim() || null,
      location:
        location === undefined
          ? existing.location
          : location?.trim() || null,
      description:
        description === undefined
          ? existing.description
          : description.trim(),
      startDate:
        startDate === undefined
          ? existing.startDate
          : new Date(startDate),
      current: current === undefined ? existing.current : current,
      sortOrder:
        sortOrder === undefined
          ? existing.sortOrder
          : Number(sortOrder),
    };

    if (
      typeof data.jobTitle !== "string" ||
      !data.jobTitle.trim() ||
      typeof data.company !== "string" ||
      !data.company.trim() ||
      typeof data.description !== "string" ||
      !data.description.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Job title, company and description are required",
      });
    }

    if (typeof data.current !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Current must be true or false",
      });
    }

    if (
      !Number.isInteger(data.sortOrder) ||
      data.sortOrder < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid sort order",
      });
    }

    if (Number.isNaN(data.startDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid start date",
      });
    }

    const newEndDate =
      data.current
        ? null
        : endDate === undefined
          ? existing.endDate
          : endDate
            ? new Date(endDate)
            : null;

    if (newEndDate && Number.isNaN(newEndDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid end date",
      });
    }

    if (newEndDate && newEndDate < data.startDate) {
      return res.status(400).json({
        success: false,
        message: "End date cannot be earlier than start date",
      });
    }

    data.endDate = newEndDate;

    const experience = await prisma.experience.update({
      where: { id },
      data,
    });

    res.json({
      success: true,
      message: "Experience updated successfully",
      experience,
    });
  } catch (error) {
    console.error("Update experience error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to update experience",
    });
  }
};

export const deleteExperience = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid experience ID",
      });
    }

    await prisma.experience.delete({ where: { id } });

    res.json({
      success: true,
      message: "Experience deleted successfully",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Experience not found",
      });
    }

    console.error("Delete experience error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to delete experience",
    });
  }
};