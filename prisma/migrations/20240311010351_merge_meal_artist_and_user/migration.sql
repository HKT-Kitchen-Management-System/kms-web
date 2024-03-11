/*
  Warnings:

  - You are about to drop the `MealArtist` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_MealToMealArtist` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `type` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "UserType" AS ENUM ('USER', 'SYSTEM', 'MEAL_ARTIST');

-- DropForeignKey
ALTER TABLE "Shift" DROP CONSTRAINT "Shift_mealArtistId_fkey";

-- DropForeignKey
ALTER TABLE "_MealToMealArtist" DROP CONSTRAINT "_MealToMealArtist_A_fkey";

-- DropForeignKey
ALTER TABLE "_MealToMealArtist" DROP CONSTRAINT "_MealToMealArtist_B_fkey";

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "picture" TEXT,
ADD COLUMN     "specialty" TEXT,
ADD COLUMN     "type" "UserType" NOT NULL;

-- DropTable
DROP TABLE "MealArtist";

-- DropTable
DROP TABLE "_MealToMealArtist";

-- CreateTable
CREATE TABLE "_MealToUser" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_MealToUser_AB_unique" ON "_MealToUser"("A", "B");

-- CreateIndex
CREATE INDEX "_MealToUser_B_index" ON "_MealToUser"("B");

-- AddForeignKey
ALTER TABLE "Shift" ADD CONSTRAINT "Shift_mealArtistId_fkey" FOREIGN KEY ("mealArtistId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MealToUser" ADD CONSTRAINT "_MealToUser_A_fkey" FOREIGN KEY ("A") REFERENCES "Meal"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_MealToUser" ADD CONSTRAINT "_MealToUser_B_fkey" FOREIGN KEY ("B") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
