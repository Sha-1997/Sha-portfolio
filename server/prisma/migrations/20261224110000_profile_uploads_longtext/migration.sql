-- AlterTable: allow uploaded profile image / resume stored as data URLs
ALTER TABLE `profiles` MODIFY `profileImage` LONGTEXT NULL, MODIFY `resumeUrl` LONGTEXT NULL;
