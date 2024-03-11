-- CreateTable
CREATE TABLE "_OrderMenuOptions" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "_OrderMenuOptions_AB_unique" ON "_OrderMenuOptions"("A", "B");

-- CreateIndex
CREATE INDEX "_OrderMenuOptions_B_index" ON "_OrderMenuOptions"("B");

-- AddForeignKey
ALTER TABLE "_OrderMenuOptions" ADD CONSTRAINT "_OrderMenuOptions_A_fkey" FOREIGN KEY ("A") REFERENCES "Menu"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_OrderMenuOptions" ADD CONSTRAINT "_OrderMenuOptions_B_fkey" FOREIGN KEY ("B") REFERENCES "Order"("id") ON DELETE CASCADE ON UPDATE CASCADE;
