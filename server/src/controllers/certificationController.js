import { prisma } from "../config/prisma.js";

const isValidDate = (value) => {
  if (!value) return false;
  return !Number.isNaN(new Date(value).getTime());
};

const validateCertification = (body) => {
  const {
    name,
    issuingOrg,
    issueDate,
    expiryDate,
    noExpiry,
    sortOrder,
    credentialUrl,
  } = body;

  if (!name?.trim()) return "Certification name is required.";
  if (!issuingOrg?.trim()) return "Issuing organization is required.";

  if (!isValidDate(issueDate)) {
    return "A valid issue date is required.";
  }

  if (noExpiry !== undefined && typeof noExpiry !== "boolean") {
    return "noExpiry must be true or false.";
  }

  if (!noExpiry && expiryDate) {
    if (!isValidDate(expiryDate)) {
      return "Please provide a valid expiry date.";
    }

    if (new Date(expiryDate) < new Date(issueDate)) {
      return "Expiry date cannot be before the issue date.";
    }
  }

  if (
    sortOrder !== undefined &&
    (!Number.isInteger(Number(sortOrder)) || Number(sortOrder) < 0)
  ) {
    return "Sort order must be a non-negative number.";
  }

  if (credentialUrl) {
    try {
      const url = new URL(credentialUrl);
      if (!["http:", "https:"].includes(url.protocol)) {
        return "Credential URL must use HTTP or HTTPS.";
      }
    } catch {
      return "Please provide a valid credential URL.";
    }
  }

  return null;
};

const prepareCertificationData = (body) => ({
  name: body.name.trim(),
  issuingOrg: body.issuingOrg.trim(),
  credentialId: body.credentialId?.trim() || null,
  credentialUrl: body.credentialUrl?.trim() || null,
  issueDate: new Date(body.issueDate),
  expiryDate:
    body.noExpiry === true || !body.expiryDate
      ? null
      : new Date(body.expiryDate),
  noExpiry: body.noExpiry === true,
  description: body.description?.trim() || null,
  sortOrder: Number(body.sortOrder ?? 0),
});

// GET ALL CERTIFICATIONS
export const getCertifications = async (req, res) => {
  try {
    const certifications = await prisma.certification.findMany({
      orderBy: [
        { sortOrder: "asc" },
        { issueDate: "desc" },
      ],
    });

    res.status(200).json({
      success: true,
      data: certifications,
    });
  } catch (error) {
    console.error("Get certifications error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch certifications.",
    });
  }
};

// GET CERTIFICATION BY ID
export const getCertificationById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid certification ID.",
      });
    }

    const certification = await prisma.certification.findUnique({
      where: { id },
    });

    if (!certification) {
      return res.status(404).json({
        success: false,
        message: "Certification not found.",
      });
    }

    res.status(200).json({
      success: true,
      data: certification,
    });
  } catch (error) {
    console.error("Get certification error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch certification.",
    });
  }
};

// CREATE CERTIFICATION
export const createCertification = async (req, res) => {
  try {
    const validationError = validateCertification(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const certification = await prisma.certification.create({
      data: prepareCertificationData(req.body),
    });

    res.status(201).json({
      success: true,
      message: "Certification created successfully.",
      data: certification,
    });
  } catch (error) {
    console.error("Create certification error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create certification.",
    });
  }
};

// UPDATE CERTIFICATION
export const updateCertification = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid certification ID.",
      });
    }

    const validationError = validateCertification(req.body);

    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const certification = await prisma.certification.update({
      where: { id },
      data: prepareCertificationData(req.body),
    });

    res.status(200).json({
      success: true,
      message: "Certification updated successfully.",
      data: certification,
    });
  } catch (error) {
    console.error("Update certification error:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Certification not found.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to update certification.",
    });
  }
};

// DELETE CERTIFICATION
export const deleteCertification = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid certification ID.",
      });
    }

    await prisma.certification.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      message: "Certification deleted successfully.",
    });
  } catch (error) {
    console.error("Delete certification error:", error);

    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Certification not found.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to delete certification.",
    });
  }
};