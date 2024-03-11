/*
  Warnings:

  - You are about to drop the `_MenuOptions` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_MenuOptions" DROP CONSTRAINT "_MenuOptions_A_fkey";

-- DropForeignKey
ALTER TABLE "_MenuOptions" DROP CONSTRAINT "_MenuOptions_B_fkey";

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "selectedMenuId" INTEGER;

-- DropTable
DROP TABLE "_MenuOptions";

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_selectedMenuId_fkey" FOREIGN KEY ("selectedMenuId") REFERENCES "Menu"("id") ON DELETE SET NULL ON UPDATE CASCADE;
