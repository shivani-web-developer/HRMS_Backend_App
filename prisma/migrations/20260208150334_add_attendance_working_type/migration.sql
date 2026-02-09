/*
  Warnings:

  - The values [HALF_DAY] on the enum `AttendanceStatus` will be removed. If these variants are still used in the database, this will fail.
  - A unique constraint covering the columns `[employeeId,punchDate]` on the table `Attendance` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "AttendanceStatus_new" AS ENUM ('PRESENT', 'ABSENT', 'LEAVE', 'LATE');
ALTER TABLE "Attendance" ALTER COLUMN "status" DROP DEFAULT;
ALTER TABLE "Attendance" ALTER COLUMN "status" TYPE "AttendanceStatus_new" USING ("status"::text::"AttendanceStatus_new");
ALTER TYPE "AttendanceStatus" RENAME TO "AttendanceStatus_old";
ALTER TYPE "AttendanceStatus_new" RENAME TO "AttendanceStatus";
DROP TYPE "AttendanceStatus_old";
ALTER TABLE "Attendance" ALTER COLUMN "status" SET DEFAULT 'PRESENT';
COMMIT;

-- AlterEnum
ALTER TYPE "WorkingType" ADD VALUE 'PART_TIME';

-- AlterTable
ALTER TABLE "Attendance" ADD COLUMN     "workingType" "WorkingType",
ALTER COLUMN "punchDate" SET DATA TYPE DATE,
ALTER COLUMN "punchInLocation" SET DATA TYPE TEXT,
ALTER COLUMN "punchOutLocation" SET DATA TYPE TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Attendance_employeeId_punchDate_key" ON "Attendance"("employeeId", "punchDate");
