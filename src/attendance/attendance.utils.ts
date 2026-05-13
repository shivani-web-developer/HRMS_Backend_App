import { AttendanceStatus, WorkingType } from "@prisma/client";

// Office constants
export const OFFICE_START_TIME = 10; // 10 AM
export const OFFICE_END_TIME = 18;  // 6 PM
export const GRACE_TIME_HOURS = 1;  // 1 hour grace
export const OFFICE_WORKING_HOURS = 8;

/** Convert dd-mm-yyyy to UTC Date at start of day */
export function parseDDMMYYYY(date: string): Date {
  if (!date || typeof date !== 'string') {
    throw new Error(`Invalid date string: ${date}`);
  }

  const parts = date.split('-');
  if (parts.length !== 3) {
    throw new Error(`Invalid date format. Expected dd-mm-yyyy, got: ${date}`);
  }

  const [dd, mm, yyyy] = parts.map(Number);
  
  if (isNaN(dd) || isNaN(mm) || isNaN(yyyy)) {
    throw new Error(`Invalid date values in: ${date}`);
  }

  const parsedDate = new Date(Date.UTC(yyyy, mm - 1, dd, 0, 0, 0));
  
  if (isNaN(parsedDate.getTime())) {
    throw new Error(`Could not parse date: ${date}`);
  }

  return parsedDate;
}

/** Convert dd-mm-yyyy + HH:mm to DateTime (store local time as UTC) */
export function buildDateTime(date: string, time: string): Date {
  const [dd, mm, yyyy] = date.split('-').map(Number);
  const [hh, min] = time.split(':').map(Number);

  // Create date with the exact time provided (no timezone conversion)
  // This stores 12:30 as 12:30 UTC in the database
  return new Date(Date.UTC(yyyy, mm - 1, dd, hh, min, 0, 0));
}

/** Calculate working hours in decimal */
export function calculateWorkingHours(punchIn: Date, punchOut: Date): number {
  const diffMs = punchOut.getTime() - punchIn.getTime();
  return Number((diffMs / (1000 * 60 * 60)).toFixed(2));
}

export function calculateStatus(punchIn: Date): AttendanceStatus {
  if (!punchIn || isNaN(punchIn.getTime())) {
    return AttendanceStatus.ABSENT;
  }

  // READ AS UTC because you STORED as UTC
  const hours = punchIn.getUTCHours();
  const minutes = punchIn.getUTCMinutes();

  const punchMinutes = hours * 60 + minutes;
  const officeStartMinutes = OFFICE_START_TIME * 60;
  const officeEndMinutes = OFFICE_END_TIME * 60;
  const graceMinutes = GRACE_TIME_HOURS * 60;

  if (punchMinutes <= officeStartMinutes + graceMinutes) {
    return AttendanceStatus.PRESENT;
  }
  if (punchMinutes > officeEndMinutes) {
    return AttendanceStatus.ABSENT;
  }
  return AttendanceStatus.LATE;
}

/** Determine working type from hours */
export function calculateWorkingType(hours: number): WorkingType {
  if (hours >= OFFICE_WORKING_HOURS) return WorkingType.FULL_TIME;
  if (hours >= OFFICE_WORKING_HOURS / 2) return WorkingType.HALF_DAY;
  return WorkingType.PART_TIME;
}