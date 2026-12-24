import { createHash } from "crypto";
import { prisma } from "../config/prisma.js";
import { resumePdfBase64 } from "./resumePdf.js";
import { profileImageBase64 } from "./profileImage.js";
import { cleanupIgnoredVisitorLogs } from "../utils/ignoredVisitors.js";

const resumeDataUrl = `data:application/pdf;base64,${resumePdfBase64}`;
const profileImageDataUrl = `data:image/jpeg;base64,${profileImageBase64}`;

// SHA-256 of the previous profile image data URL (his earlier admin upload,
// 64,815 chars). The themed image replaces it only when the stored value is
// exactly that old upload, or empty — a photo uploaded later in the admin
// panel is never overwritten on restart/redeploy.
const previousProfileImageSha256 =
  "279ff3cc8d317a44a6419c34bd5b77d968b530478174625de4d8856e628a1c45";

// SHA-256 of the previous seeded resume PDF data URL (499,410-byte PDF,
// seeded 2026-12-24). The updated resume in resumePdf.js replaces the
// stored resume only when it is empty or still exactly that previous
// seeded PDF — a resume uploaded later in the admin panel is never
// overwritten on restart/redeploy.
const previousResumeSha256 =
  "7b7761e490079a6a4e57a4960af10d793920d8e0104701852aa6e1a9ba95be51";

// One-time portfolio seed from Muhiyadheen Sha's Full Stack Developer resume.
//
// Safety rules:
// - Each table is seeded ONLY when it is empty, so edits made later in the
//   admin panel are never overwritten on restart/redeploy.
// - The only exception: if a table contains nothing but the obvious test
//   entries created while checking the admin panel (exact placeholder values
//   below), those test rows are removed first so the real data can seed.
// - Any failure is logged and swallowed; seeding must never crash the server.

const profileData = {
  fullName: "Muhiyadheen Sha",
  professionalTitle: "Full Stack Web Developer",
  profileImage: profileImageDataUrl,
  about:
    "Full Stack Web Developer with 4+ years of experience, including 2 years in the UAE, developing and maintaining websites and web applications with React, Node.js, PHP (Laravel, CodeIgniter), and WordPress. Experienced in modern front-end interfaces, back-end development, MySQL and PostgreSQL integration, REST APIs and third-party integrations, and in deploying, hosting, and troubleshooting live sites using Git, GitHub, Docker, and AWS.",
  email: "moidheensha1997@gmail.com",
  phone: "+971 54 474 9814",
  location: "Dubai, UAE",
  linkedinUrl: "https://www.linkedin.com/in/moidheensha",
  githubUrl: "https://github.com/sha-1997",
  websiteUrl: "https://sha-portfolio-five.vercel.app",
  resumeUrl: resumeDataUrl,
};

// Skill levels are conservative estimates based on years of use; they can be
// adjusted anytime in the admin panel.
const skillsData = [
  // Frontend Development
  { name: "React.js", category: "Frontend Development", level: 85, featured: true },
  { name: "TypeScript", category: "Frontend Development", level: 82, featured: true },
  { name: "JavaScript", category: "Frontend Development", level: 88, featured: true },
  { name: "HTML5", category: "Frontend Development", level: 90 },
  { name: "CSS3", category: "Frontend Development", level: 90 },
  { name: "Tailwind CSS", category: "Frontend Development", level: 85, featured: true },
  { name: "Bootstrap", category: "Frontend Development", level: 85 },
  { name: "jQuery", category: "Frontend Development", level: 85 },
  { name: "AJAX", category: "Frontend Development", level: 85 },
  { name: "Responsive Web Design", category: "Frontend Development", level: 88 },
  // Backend Development
  { name: "Node.js", category: "Backend Development", level: 82, featured: true },
  { name: "Core PHP", category: "Backend Development", level: 88, featured: true },
  { name: "Laravel", category: "Backend Development", level: 85, featured: true },
  { name: "CodeIgniter", category: "Backend Development", level: 88, featured: true },
  { name: "WordPress", category: "Backend Development", level: 88, featured: true },
  { name: "REST APIs", category: "Backend Development", level: 88 },
  { name: "JWT Authentication", category: "Backend Development", level: 82 },
  // Database Management
  { name: "MySQL", category: "Database Management", level: 88, featured: true },
  { name: "PostgreSQL", category: "Database Management", level: 82, featured: true },
  { name: "Prisma ORM", category: "Database Management", level: 80 },
  // Tools & Platforms
  { name: "Docker", category: "Tools & Platforms", level: 80 },
  { name: "AWS", category: "Tools & Platforms", level: 75 },
  { name: "Git", category: "Tools & Platforms", level: 85 },
  { name: "GitHub", category: "Tools & Platforms", level: 85 },
  { name: "Nginx", category: "Tools & Platforms", level: 78 },
  { name: "Postman", category: "Tools & Platforms", level: 85 },
  { name: "Composer", category: "Tools & Platforms", level: 82 },
  { name: "VS Code", category: "Tools & Platforms", level: 88 },
].map((skill, index) => ({ ...skill, sortOrder: index + 1 }));

const experiencesData = [
  {
    jobTitle: "Full Stack Developer",
    company: "JovianeX Technologies FZE LLC",
    employmentType: null,
    location: "Dubai, UAE (Remote)",
    startDate: new Date("2026-04-01"),
    endDate: new Date("2026-11-01"),
    current: false,
    description: [
      "Developed full-stack web applications using React, TypeScript, and Node.js, covering UI development, API layers, database design, and production deployment.",
      "Built reusable, responsive React components in TypeScript and connected them to backend services through REST APIs, handling loading, error, and validation states.",
      "Designed and integrated RESTful APIs in Node.js that support frontend applications and business workflows, with consistent request validation and error handling.",
      "Developed backend services using Prisma ORM, PostgreSQL, and TypeScript, including schema design, relations, migrations, and data access layers.",
      "Implemented JWT-based authentication and role-based access control so that users, admins, and other roles only reach the data and screens permitted to them.",
      "Secured API integrations with token verification, protected routes, and input validation across frontend and backend.",
      "Containerized applications using Docker and Docker Compose to keep development, testing, and production environments consistent.",
      "Built and deployed full-stack modules for an AI-powered recruitment platform, covering the frontend, REST APIs, authentication, and database integration.",
      "Developed and deployed the company's corporate website and its supporting backend services.",
      "Worked in a cross-functional team, taking features from requirements through development, code review, and release.",
      "Technologies: React, TypeScript, Node.js, Prisma ORM, PostgreSQL, REST APIs, JWT, Docker.",
    ].join("\n"),
    sortOrder: 1,
  },
  {
    jobTitle: "Software Developer",
    company: "Excellence Code Marketing LLC",
    employmentType: null,
    location: "Dubai, UAE",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2026-01-01"),
    current: false,
    description: [
      "Led the backend development cycle of 4 main web projects and several smaller ones for university clients, owning requirement analysis, database design, development, testing, live deployment, and ongoing maintenance.",
      "Maintained, customized, and troubleshot live university websites, including custom WordPress themes, plugins, and a Faculty Management System with dynamic faculty profiles and department pages.",
      "Managed staging environments, site migrations, hosting, DNS, and SSL, and delivered updates and fixes after go-live.",
      "Improved site speed and performance through caching, image optimization, and optimized database queries.",
      "Built a CodeIgniter 3 and MySQL booking system for Khalifa University that enforces a 25-visitor limit per time slot, with real-time availability checks using jQuery and AJAX.",
      "Developed a student and alumni card application portal with multi-step registration, ID verification, photo upload, and an admin dashboard for reviewing applicants.",
      "Built a career opportunities management system with a draft, review, and publish workflow, an audit log, and AJAX JSON endpoints, integrated with WordPress pages.",
      "Integrated forms, CRM systems, and analytics tools, and built CRM dashboards with role-based access, filtering, and reporting.",
      "Applied security practices: server-side validation, file-type restrictions, encrypted upload filenames, and protection against XSS and SQL injection.",
      "Technologies: PHP, CodeIgniter, WordPress, MySQL, jQuery, AJAX.",
    ].join("\n"),
    sortOrder: 2,
  },
  {
    jobTitle: "Backend Developer",
    company: "National Informatics Centre (Government of India)",
    employmentType: null,
    location: "Kerala, India",
    startDate: new Date("2022-08-01"),
    endDate: new Date("2024-01-01"),
    current: false,
    description: [
      "Developed PHP CodeIgniter and MySQL financial applications for departmental accounting and annual financial tracking in a government environment.",
      "Built financial reporting modules including Trial Balance, Balance Sheet, Cash Book, Day Book, and Receipts & Payments, with date-range and ledger-wise reports.",
      "Implemented role-based access control for employees, departments, and cash counters, with secure CRUD operations and server-side validation.",
      "Wrote and optimized MySQL queries and database structures, and supported the applications after release by resolving bugs and making requested changes.",
      "Technologies: PHP, CodeIgniter, MySQL.",
    ].join("\n"),
    sortOrder: 3,
  },
  {
    jobTitle: "Web Development Intern",
    company: "Lapiz Web Art",
    employmentType: "Internship",
    location: "Kerala, India",
    startDate: new Date("2021-01-01"),
    endDate: new Date("2022-06-01"),
    current: false,
    description: [
      "Worked on PHP CodeIgniter and MySQL web application development, building responsive interfaces and database-driven features.",
      "Technologies: PHP, CodeIgniter, MySQL.",
    ].join("\n"),
    sortOrder: 4,
  },
];

const educationData = [
  {
    institution: "APJ Abdul Kalam Technological University",
    degree: "Master of Computer Applications (MCA)",
    fieldOfStudy: "Computer Applications",
    location: "Kerala, India",
    startDate: new Date("2018-01-01"),
    endDate: new Date("2020-01-01"),
    current: false,
    grade: null,
    description: null,
    sortOrder: 1,
  },
  {
    institution: "Mahatma Gandhi University",
    degree: "Bachelor of Computer Applications (BCA)",
    fieldOfStudy: "Computer Applications",
    location: "Kerala, India",
    startDate: new Date("2015-01-01"),
    endDate: new Date("2018-01-01"),
    current: false,
    grade: null,
    description: null,
    sortOrder: 2,
  },
];

const projectsData = [
  {
    title: "AI-Powered Recruitment Platform",
    slug: "ai-powered-recruitment-platform",
    shortDescription:
      "Full-stack recruitment platform modules built with React, TypeScript, and Node.js at JovianeX.",
    description:
      "Built and deployed full-stack modules for an AI-powered recruitment platform, covering the frontend, REST APIs, JWT authentication with role-based access control, and database integration using Prisma ORM and PostgreSQL. Developed reusable, responsive React components in TypeScript connected to backend services through REST APIs, with loading, error, and validation states. Applications were containerized with Docker and Docker Compose.",
    imageUrl: null,
    liveUrl: null,
    githubUrl: null,
    technologies: JSON.stringify([
      "React",
      "TypeScript",
      "Node.js",
      "Prisma ORM",
      "PostgreSQL",
      "REST APIs",
      "JWT",
      "Docker",
    ]),
    featured: true,
    published: true,
    sortOrder: 1,
  },
  {
    title: "Khalifa University Booking System",
    slug: "khalifa-university-booking-system",
    shortDescription:
      "Visitor booking system for Khalifa University with a 25-visitor limit per time slot and real-time availability checks.",
    description:
      "Built a CodeIgniter 3 and MySQL booking system for Khalifa University that enforces a 25-visitor limit per time slot, with real-time availability checks using jQuery and AJAX.",
    imageUrl: null,
    liveUrl: null,
    githubUrl: null,
    technologies: JSON.stringify(["CodeIgniter 3", "MySQL", "jQuery", "AJAX"]),
    featured: true,
    published: true,
    sortOrder: 2,
  },
  {
    title: "Student and Alumni Card Application Portal",
    slug: "student-alumni-card-application-portal",
    shortDescription:
      "Card application portal with multi-step registration, ID verification, photo upload, and an admin review dashboard.",
    description:
      "Developed a student and alumni card application portal with multi-step registration, ID verification, photo upload, and an admin dashboard for reviewing applicants. Applied security practices including server-side validation, file-type restrictions, and encrypted upload filenames.",
    imageUrl: null,
    liveUrl: null,
    githubUrl: null,
    technologies: JSON.stringify(["PHP", "MySQL"]),
    featured: false,
    published: true,
    sortOrder: 3,
  },
  {
    title: "Career Opportunities Management System",
    slug: "career-opportunities-management-system",
    shortDescription:
      "Career listings system with draft, review, and publish workflow, audit log, and AJAX JSON endpoints integrated with WordPress.",
    description:
      "Built a career opportunities management system with a draft, review, and publish workflow, an audit log, and AJAX JSON endpoints, integrated with WordPress pages.",
    imageUrl: null,
    liveUrl: null,
    githubUrl: null,
    technologies: JSON.stringify(["WordPress", "PHP", "AJAX"]),
    featured: false,
    published: true,
    sortOrder: 4,
  },
  {
    title: "Faculty Management System",
    slug: "faculty-management-system",
    shortDescription:
      "Dynamic faculty profiles and department pages for live university websites, with custom WordPress themes and plugins.",
    description:
      "Maintained, customized, and troubleshot live university websites, including custom WordPress themes, plugins, and a Faculty Management System with dynamic faculty profiles and department pages. Improved site speed and performance through caching, image optimization, and optimized database queries.",
    imageUrl: null,
    liveUrl: null,
    githubUrl: null,
    technologies: JSON.stringify(["WordPress", "PHP", "MySQL"]),
    featured: false,
    published: true,
    sortOrder: 5,
  },
  {
    title: "Government Financial Reporting System",
    slug: "government-financial-reporting-system",
    shortDescription:
      "Departmental accounting and financial reporting modules built for the National Informatics Centre, Government of India.",
    description:
      "Developed PHP CodeIgniter and MySQL financial applications for departmental accounting and annual financial tracking in a government environment. Built financial reporting modules including Trial Balance, Balance Sheet, Cash Book, Day Book, and Receipts & Payments, with date-range and ledger-wise reports. Implemented role-based access control for employees, departments, and cash counters, with secure CRUD operations and server-side validation.",
    imageUrl: null,
    liveUrl: null,
    githubUrl: null,
    technologies: JSON.stringify(["PHP", "CodeIgniter", "MySQL"]),
    featured: false,
    published: true,
    sortOrder: 6,
  },
  {
    title: "Developer Portfolio Website",
    slug: "developer-portfolio-website",
    shortDescription:
      "This portfolio: React frontend on Vercel with a Node.js, Prisma, and MySQL backend on Railway, fully managed from an admin panel.",
    description:
      "Personal portfolio website with a React (Vite) frontend deployed on Vercel and a Node.js/Express backend with Prisma ORM and MySQL deployed on Railway. Every public section — profile, skills, experience, education, and projects — loads dynamically from the database through REST APIs and is managed through a JWT-secured admin panel.",
    imageUrl: null,
    liveUrl: "https://sha-portfolio-five.vercel.app",
    githubUrl: "https://github.com/sha-1997/Sha-portfolio",
    technologies: JSON.stringify([
      "React",
      "Node.js",
      "Express",
      "Prisma ORM",
      "MySQL",
      "Vercel",
      "Railway",
    ]),
    featured: true,
    published: true,
    sortOrder: 7,
  },
];

// Exact placeholder values from admin-panel test entries. A table is only
// cleared when EVERY row matches one of these; real data is never touched.
const placeholderChecks = {
  skill: (row) => row.name === "dfsafasf",
  education: (row) => row.institution === "asA" && row.degree === "As",
  project: (row) => row.title === "sada" && row.slug === "sada",
};

async function seedTable(label, delegate, rows, isPlaceholder) {
  try {
    const existing = await delegate.findMany();

    if (existing.length > 0) {
      const onlyPlaceholders =
        isPlaceholder && existing.every((row) => isPlaceholder(row));

      if (!onlyPlaceholders) {
        console.log(
          `Portfolio seed: ${label} already has ${existing.length} row(s), skipping.`
        );
        return;
      }

      await delegate.deleteMany({
        where: { id: { in: existing.map((row) => row.id) } },
      });
      console.log(
        `Portfolio seed: removed ${existing.length} test row(s) from ${label}.`
      );
    }

    await delegate.createMany({ data: rows });
    console.log(`Portfolio seed: inserted ${rows.length} row(s) into ${label}.`);
  } catch (error) {
    console.error(`Portfolio seed: failed to seed ${label}:`, error.message);
  }
}

export async function seedPortfolioIfEmpty() {
  try {
    const profileCount = await prisma.profile.count();
    if (profileCount === 0) {
      await prisma.profile.create({ data: profileData });
      console.log("Portfolio seed: inserted profile.");
    } else {
      console.log("Portfolio seed: profile already exists, skipping.");

      // Save the resume PDF when none is set yet, or when the stored one
      // is still exactly the previous seeded PDF (hash match), so the
      // updated resume replaces it once. A resume uploaded later in the
      // admin panel is never overwritten.
      const profile = await prisma.profile.findFirst();
      if (profile) {
        const currentResume = profile.resumeUrl || "";
        const currentResumeHash = currentResume
          ? createHash("sha256").update(currentResume).digest("hex")
          : null;
        if (!currentResume || currentResumeHash === previousResumeSha256) {
          await prisma.profile.update({
            where: { id: profile.id },
            data: { resumeUrl: resumeDataUrl },
          });
          console.log("Portfolio seed: saved resume PDF into profile.");
        }
      }

      // Replace the previous profile photo with the themed one only when the
      // stored image is still that exact old upload (hash match) or empty.
      if (profile) {
        const currentImage = profile.profileImage || "";
        const currentHash = currentImage
          ? createHash("sha256").update(currentImage).digest("hex")
          : null;
        if (!currentImage || currentHash === previousProfileImageSha256) {
          await prisma.profile.update({
            where: { id: profile.id },
            data: { profileImage: profileImageDataUrl },
          });
          console.log("Portfolio seed: saved themed profile image.");
        }
      }
    }
  } catch (error) {
    console.error("Portfolio seed: failed to seed profile:", error.message);
  }

  await seedTable("skills", prisma.skill, skillsData, placeholderChecks.skill);

  // Tailwind CSS was added after the first seed: insert it only if missing,
  // never touching skills edited in the admin panel.
  try {
    const tailwind = await prisma.skill.findFirst({
      where: { name: "Tailwind CSS" },
    });
    if (!tailwind) {
      await prisma.skill.create({
        data: {
          name: "Tailwind CSS",
          category: "Frontend Development",
          level: 85,
          featured: true,
          sortOrder: 6,
        },
      });
      console.log("Portfolio seed: inserted Tailwind CSS skill.");
    }
  } catch (error) {
    console.error("Portfolio seed: failed to add Tailwind CSS:", error.message);
  }
  await seedTable("experiences", prisma.experience, experiencesData, null);
  await seedTable(
    "education",
    prisma.education,
    educationData,
    placeholderChecks.education
  );
  await seedTable("projects", prisma.project, projectsData, placeholderChecks.project);

  // The owner's own visits are never tracked; remove any rows saved
  // before the exclusion existed. Safe to run on every startup.
  await cleanupIgnoredVisitorLogs(prisma);
}
