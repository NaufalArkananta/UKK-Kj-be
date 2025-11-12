/*
  Warnings:

  - You are about to drop the column `roomId` on the `booking` table. All the data in the column will be lost.
  - You are about to drop the `room` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `booking` DROP FOREIGN KEY `Booking_roomId_fkey`;

-- DropForeignKey
ALTER TABLE `room` DROP FOREIGN KEY `Room_kosId_fkey`;

-- AlterTable
ALTER TABLE `booking` DROP COLUMN `roomId`;

-- AlterTable
ALTER TABLE `kos` ADD COLUMN `isAvailable` BOOLEAN NOT NULL DEFAULT true;

-- DropTable
DROP TABLE `room`;
