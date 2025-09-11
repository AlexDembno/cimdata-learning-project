/*
  Warnings:

  - You are about to drop the `HabitAssignment` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."HabitAssignment" DROP CONSTRAINT "HabitAssignment_childId_fkey";

-- DropForeignKey
ALTER TABLE "public"."HabitAssignment" DROP CONSTRAINT "HabitAssignment_habitId_fkey";

-- DropTable
DROP TABLE "public"."HabitAssignment";

-- CreateTable
CREATE TABLE "public"."_ChildToHabit" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_ChildToHabit_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_ChildToHabit_B_index" ON "public"."_ChildToHabit"("B");

-- AddForeignKey
ALTER TABLE "public"."_ChildToHabit" ADD CONSTRAINT "_ChildToHabit_A_fkey" FOREIGN KEY ("A") REFERENCES "public"."Child"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."_ChildToHabit" ADD CONSTRAINT "_ChildToHabit_B_fkey" FOREIGN KEY ("B") REFERENCES "public"."Habit"("id") ON DELETE CASCADE ON UPDATE CASCADE;
