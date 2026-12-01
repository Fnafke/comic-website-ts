/*
  Warnings:

  - A unique constraint covering the columns `[chapterType,chapterNumber]` on the table `Chapter` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Chapter_chapterType_chapterNumber_key" ON "Chapter"("chapterType", "chapterNumber");
