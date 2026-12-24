import { prisma } from "../config/prisma.js";

const profileFields = [
  "fullName",
  "professionalTitle",
  "profileImage",
  "about",
  "email",
  "phone",
  "location",
  "linkedinUrl",
  "githubUrl",
  "websiteUrl",
  "resumeUrl",
];

const DATA_URL_RULES = {
  profileImage: {
    pattern: /^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=\s]+$/,
    maxLength: 1500000,
    message: "Profile image upload is invalid or too large.",
  },
  resumeUrl: {
    pattern: /^data:application\/pdf;base64,[A-Za-z0-9+/=\s]+$/,
    maxLength: 3000000,
    message: "Resume upload must be a PDF smaller than 2MB.",
  },
};

const validateUrl = (value, fieldName, field) => {
  if (!value) return null;

  if (typeof value === "string" && value.startsWith("data:")) {
    const rule = DATA_URL_RULES[field];

    if (!rule || value.length > rule.maxLength || !rule.pattern.test(value)) {
      return rule ? rule.message : `${fieldName} must be a valid URL.`;
    }

    return null;
  }

  try {
    const url = new URL(value);

    if (!["http:", "https:"].includes(url.protocol)) {
      return `${fieldName} must use HTTP or HTTPS.`;
    }

    return null;
  } catch {
    return `${fieldName} must be a valid URL.`;
  }
};

const prepareProfileData = (body) => {
  const data = {};

  for (const field of profileFields) {
    if (field in body) {
      data[field] =
        typeof body[field] === "string"
          ? body[field].trim() || null
          : body[field];
    }
  }

  return data;
};

// GET PROFILE
export const getProfile = async (req, res) => {
  try {
    const profile = await prisma.profile.findFirst({
      orderBy: { id: "asc" },
    });

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Get profile error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch profile.",
    });
  }
};

// CREATE OR UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const { fullName, professionalTitle } = req.body;

    if (!fullName?.trim() || !professionalTitle?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Full name and professional title are required.",
      });
    }

    const urlFields = [
      ["profileImage", "Profile image URL"],
      ["linkedinUrl", "LinkedIn URL"],
      ["githubUrl", "GitHub URL"],
      ["websiteUrl", "Website URL"],
      ["resumeUrl", "Resume URL"],
    ];

    for (const [field, label] of urlFields) {
      const error = validateUrl(req.body[field], label, field);

      if (error) {
        return res.status(400).json({
          success: false,
          message: error,
        });
      }
    }

    const data = prepareProfileData(req.body);

    const existingProfile = await prisma.profile.findFirst({
      orderBy: { id: "asc" },
    });

    let profile;

    if (existingProfile) {
      profile = await prisma.profile.update({
        where: { id: existingProfile.id },
        data,
      });
    } else {
      profile = await prisma.profile.create({
        data,
      });
    }

    res.status(200).json({
      success: true,
      message: existingProfile
        ? "Profile updated successfully."
        : "Profile created successfully.",
      data: profile,
    });
  } catch (error) {
    console.error("Save profile error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to save profile.",
    });
  }
};