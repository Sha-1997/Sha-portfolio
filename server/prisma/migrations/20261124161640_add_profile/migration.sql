-- CreateTable
CREATE TABLE `profiles` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `fullName` VARCHAR(150) NOT NULL,
    `professionalTitle` VARCHAR(200) NOT NULL,
    `profileImage` VARCHAR(500) NULL,
    `about` TEXT NULL,
    `email` VARCHAR(150) NULL,
    `phone` VARCHAR(50) NULL,
    `location` VARCHAR(150) NULL,
    `linkedinUrl` VARCHAR(500) NULL,
    `githubUrl` VARCHAR(500) NULL,
    `websiteUrl` VARCHAR(500) NULL,
    `resumeUrl` VARCHAR(500) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
