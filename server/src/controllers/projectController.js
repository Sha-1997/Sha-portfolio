
import { prisma } from "../config/prisma.js";

const createSlug = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const formatProject = (project) => ({
  ...project,
  technologies: JSON.parse(project.technologies || "[]"),
});



// GET published projects (public portfolio)
export const getPublicProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: {
        published: true,
      },
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });

    res.json({
      success: true,
      projects: projects.map(formatProject),
    });
  } catch (error) {
    console.error("Get public projects error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch public projects",
    });
  }
};

// GET all projects
export const getProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { createdAt: "desc" },
      ],
    });

    res.json({
      success: true,
      projects: projects.map(formatProject),
    });
  } catch (error) {
    console.error("Get projects error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch projects",
    });
  }
};

// GET single project
export const getProjectById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    const project = await prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    res.json({
      success: true,
      project: formatProject(project),
    });
  } catch (error) {
    console.error("Get project error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch project",
    });
  }
};

// CREATE project
export const createProject = async (req, res) => {
  try {
    const {
      title,
      shortDescription,
      description,
      imageUrl,
      liveUrl,
      githubUrl,
      technologies,
      featured,
      published,
      sortOrder,
    } = req.body;

    if (
      !title?.trim() ||
      !shortDescription?.trim() ||
      !description?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title, short description and description are required",
      });
    }

    if (!Array.isArray(technologies)) {
      return res.status(400).json({
        success: false,
        message: "Technologies must be an array",
      });
    }

    const slug = createSlug(title);

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid project title",
      });
    }

    const existing = await prisma.project.findUnique({
      where: { slug },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: "A project with this title already exists",
      });
    }

    const project = await prisma.project.create({
      data: {
        title: title.trim(),
        slug,
        shortDescription: shortDescription.trim(),
        description: description.trim(),
        imageUrl: imageUrl?.trim() || null,
        liveUrl: liveUrl?.trim() || null,
        githubUrl: githubUrl?.trim() || null,
        technologies: JSON.stringify(technologies),
        featured: featured === true,
        published: published !== false,
        sortOrder: Number.isInteger(Number(sortOrder))
          ? Number(sortOrder)
          : 0,
      },
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully",
      project: formatProject(project),
    });
  } catch (error) {
    console.error("Create project error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to create project",
    });
  }
};

// UPDATE project
export const updateProject = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    const existing = await prisma.project.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    const {
      title,
      shortDescription,
      description,
      imageUrl,
      liveUrl,
      githubUrl,
      technologies,
      featured,
      published,
      sortOrder,
    } = req.body;

    if (
      title !== undefined && !title.trim() ||
      shortDescription !== undefined && !shortDescription.trim() ||
      description !== undefined && !description.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Text fields cannot be empty",
      });
    }

    if (
      technologies !== undefined &&
      !Array.isArray(technologies)
    ) {
      return res.status(400).json({
        success: false,
        message: "Technologies must be an array",
      });
    }

    const slug = title !== undefined
      ? createSlug(title)
      : existing.slug;

    if (!slug) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid project title",
      });
    }

    const duplicate = await prisma.project.findFirst({
      where: {
        slug,
        NOT: { id },
      },
    });

    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: "Another project already uses this title",
      });
    }

    const data = {};

    if (title !== undefined) data.title = title.trim();
    if (shortDescription !== undefined) {
      data.shortDescription = shortDescription.trim();
    }
    if (description !== undefined) data.description = description.trim();
    if (imageUrl !== undefined) data.imageUrl = imageUrl?.trim() || null;
    if (liveUrl !== undefined) data.liveUrl = liveUrl?.trim() || null;
    if (githubUrl !== undefined) data.githubUrl = githubUrl?.trim() || null;
    if (technologies !== undefined) {
      data.technologies = JSON.stringify(technologies);
    }
    if (featured !== undefined) data.featured = featured === true;
    if (published !== undefined) data.published = published === true;

    if (
      sortOrder !== undefined &&
      Number.isInteger(Number(sortOrder))
    ) {
      data.sortOrder = Number(sortOrder);
    }

    if (title !== undefined) data.slug = slug;

    const project = await prisma.project.update({
      where: { id },
      data,
    });

    res.json({
      success: true,
      message: "Project updated successfully",
      project: formatProject(project),
    });
  } catch (error) {
    console.error("Update project error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to update project",
    });
  }
};

// DELETE project
export const deleteProject = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID",
      });
    }

    const existing = await prisma.project.findUnique({
      where: { id },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    await prisma.project.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    console.error("Delete project error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to delete project",
    });
  }
};
