/*
  Warnings:

  - You are about to drop the `_OrderToShift` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `orderId` to the `Shift` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_OrderToShift" DROP CONSTRAINT "_OrderToShift_A_fkey";

-- DropForeignKey
ALTER TABLE "_OrderToShift" DROP CONSTRAINT "_OrderToShift_B_fkey";

-- AlterTable
ALTER TABLE "Shift" ADD COLUMN     "orderId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "_OrderToShift";

-- AddForeignKey
ALTER TABLE "Shift" ADD CONSTRAINT "Shift_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "Order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
