import { prisma } from "../config/prisma.js";

export const getSkills = async (req, res) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { name: "asc" },
      ],
    });

    res.json({
      success: true,
      skills,
    });
  } catch (error) {
    console.error("Get skills error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch skills",
    });
  }
};

export const getSkillById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid skill ID",
      });
    }

    const skill = await prisma.skill.findUnique({
      where: { id },
    });

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: "Skill not found",
      });
    }

    res.json({ success: true, skill });
  } catch (error) {
    console.error("Get skill error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to fetch skill",
    });
  }
};

export const createSkill = async (req, res) => {
  try {
    const { name, category, level, sortOrder, featured } = req.body;

    if (!name?.trim() || !category?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Skill name and category are required",
      });
    }

    const numericLevel = Number(level ?? 80);
    const numericOrder = Number(sortOrder ?? 0);

    if (
      !Number.isInteger(numericLevel) ||
      numericLevel < 0 ||
      numericLevel > 100
    ) {
      return res.status(400).json({
        success: false,
        message: "Skill level must be between 0 and 100",
      });
    }

    if (!Number.isInteger(numericOrder) || numericOrder < 0) {
      return res.status(400).json({
        success: false,
        message: "Sort order must be a non-negative integer",
      });
    }

    const skill = await prisma.skill.create({
      data: {
        name: name.trim(),
        category: category.trim(),
        level: numericLevel,
        sortOrder: numericOrder,
        featured: Boolean(featured),
      },
    });

    res.status(201).json({
      success: true,
      message: "Skill created successfully",
      skill,
    });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "This skill already exists",
      });
    }

    console.error("Create skill error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to create skill",
    });
  }
};

export const updateSkill = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid skill ID",
      });
    }

    const existingSkill = await prisma.skill.findUnique({
      where: { id },
    });

    if (!existingSkill) {
      return res.status(404).json({
        success: false,
        message: "Skill not found",
      });
    }

    const { name, category, level, sortOrder, featured } = req.body;
    const data = {};

    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
          success: false,
          message: "Skill name cannot be empty",
        });
      }
      data.name = name.trim();
    }

    if (category !== undefined) {
      if (typeof category !== "string" || !category.trim()) {
        return res.status(400).json({
          success: false,
          message: "Category cannot be empty",
        });
      }
      data.category = category.trim();
    }

    if (level !== undefined) {
      const numericLevel = Number(level);

      if (
        !Number.isInteger(numericLevel) ||
        numericLevel < 0 ||
        numericLevel > 100
      ) {
        return res.status(400).json({
          success: false,
          message: "Skill level must be between 0 and 100",
        });
      }

      data.level = numericLevel;
    }

    if (sortOrder !== undefined) {
      const numericOrder = Number(sortOrder);

      if (!Number.isInteger(numericOrder) || numericOrder < 0) {
        return res.status(400).json({
          success: false,
          message: "Sort order must be a non-negative integer",
        });
      }

      data.sortOrder = numericOrder;
    }

    if (featured !== undefined) {
      if (typeof featured !== "boolean") {
        return res.status(400).json({
          success: false,
          message: "Featured must be true or false",
        });
      }
      data.featured = featured;
    }

    const skill = await prisma.skill.update({
      where: { id },
      data,
    });

    res.json({
      success: true,
      message: "Skill updated successfully",
      skill,
    });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "This skill already exists",
      });
    }

    console.error("Update skill error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to update skill",
    });
  }
};

export const deleteSkill = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid skill ID",
      });
    }

    await prisma.skill.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: "Skill deleted successfully",
    });
  } catch (error) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Skill not found",
      });
    }

    console.error("Delete skill error:", error);
    res.status(500).json({
      success: false,
      message: "Unable to delete skill",
    });
  }
};