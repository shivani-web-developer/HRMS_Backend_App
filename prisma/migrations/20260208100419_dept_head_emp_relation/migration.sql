/*
  Warnings:

  - You are about to drop the column `level` on the `Designation` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `Designation` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[DepartmentId]` on the table `Department` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[headOfDeptId]` on the table `Department` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[DesignationCode]` on the table `Designation` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[departmentId,name]` on the table `Designation` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `DepartmentId` to the `Department` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Department` table without a default value. This is not possible if the table is not empty.
  - Added the required column `DesignationCode` to the `Designation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `departmentId` to the `Designation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Designation` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Designation` table without a default value. This is not possible if the table is not empty.
  - Made the column `phone` on table `Employee` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "WorkingType" AS ENUM ('FULL_TIME', 'HALF_DAY');

-- DropIndex
DROP INDEX "Designation_title_key";

-- AlterTable
ALTER TABLE "Department" ADD COLUMN     "DepartmentId" TEXT NOT NULL,
ADD COLUMN     "headOfDeptId" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Designation" DROP COLUMN "level",
DROP COLUMN "title",
ADD COLUMN     "DesignationCode" TEXT NOT NULL,
ADD COLUMN     "departmentId" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Employee" ADD COLUMN     "alternativePhone" TEXT,
ALTER COLUMN "lastName" DROP NOT NULL,
ALTER COLUMN "phone" SET NOT NULL;

-- CreateTable
CREATE TABLE "Counter" (
    "id" TEXT NOT NULL,
    "value" INTEGER NOT NULL,

    CONSTRAINT "Counter_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Department_DepartmentId_key" ON "Department"("DepartmentId");

-- CreateIndex
CREATE UNIQUE INDEX "Department_headOfDeptId_key" ON "Department"("headOfDeptId");

-- CreateIndex
CREATE UNIQUE INDEX "Designation_DesignationCode_key" ON "Designation"("DesignationCode");

-- CreateIndex
CREATE UNIQUE INDEX "Designation_departmentId_name_key" ON "Designation"("departmentId", "name");

-- AddForeignKey
ALTER TABLE "Department" ADD CONSTRAINT "Department_headOfDeptId_fkey" FOREIGN KEY ("headOfDeptId") REFERENCES "Employee"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Designation" ADD CONSTRAINT "Designation_departmentId_fkey" FOREIGN KEY ("departmentId") REFERENCES "Department"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
