/*
  Warnings:

  - You are about to drop the column `householdId` on the `Child` table. All the data in the column will be lost.
  - You are about to drop the column `householdId` on the `Habit` table. All the data in the column will be lost.
  - You are about to drop the `Household` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[userId,slug]` on the table `Habit` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `Child` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `Habit` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "public"."Child" DROP CONSTRAINT "Child_householdId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Habit" DROP CONSTRAINT "Habit_householdId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Household" DROP CONSTRAINT "Household_ownerId_fkey";

-- DropIndex
DROP INDEX "public"."Child_householdId_idx";

-- DropIndex
DROP INDEX "public"."Habit_householdId_idx";

-- DropIndex
DROP INDEX "public"."Habit_householdId_slug_key";

-- AlterTable
ALTER TABLE "public"."Child" DROP COLUMN "householdId",
ADD COLUMN     "userId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "public"."Habit" DROP COLUMN "householdId",
ADD COLUMN     "userId" TEXT NOT NULL;

-- DropTable
DROP TABLE "public"."Household";

-- CreateIndex
CREATE INDEX "Child_userId_idx" ON "public"."Child"("userId");

-- CreateIndex
CREATE INDEX "Habit_userId_idx" ON "public"."Habit"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Habit_userId_slug_key" ON "public"."Habit"("userId", "slug");

-- AddForeignKey
ALTER TABLE "public"."Child" ADD CONSTRAINT "Child_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Habit" ADD CONSTRAINT "Habit_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
