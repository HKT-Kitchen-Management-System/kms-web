/*
  Warnings:

  - Made the column `message` on table `Order` required. This step will fail if there are existing NULL values in that column.
  - Made the column `dietaryRequirements` on table `Order` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Order" ALTER COLUMN "message" SET NOT NULL,
ALTER COLUMN "dietaryRequirements" SET NOT NULL;
