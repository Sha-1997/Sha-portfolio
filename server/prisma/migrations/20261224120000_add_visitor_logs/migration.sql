-- CreateTable
CREATE TABLE `visitor_logs` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `ipAddress` VARCHAR(64) NOT NULL,
    `path` VARCHAR(255) NOT NULL,
    `referrer` VARCHAR(500) NULL,
    `userAgent` VARCHAR(500) NULL,
    `device` VARCHAR(50) NULL,
    `browser` VARCHAR(50) NULL,
    `country` VARCHAR(100) NULL,
    `city` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `visitor_logs_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
