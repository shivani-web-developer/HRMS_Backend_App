import { AttendanceStatus, WorkingType } from "@prisma/client";

// Office constants
export const OFFICE_START_TIME = 10; // 10 AM IST
export const OFFICE_END_TIME = 18;  // 6 PM IST
export const GRACE_TIME_HOURS = 1;  // 1 hour grace
export const OFFICE_WORKING_HOURS = 8;

/** Convert dd-mm-yyyy to UTC Date at start of day */
export function parseDDMMYYYY(date: string): Date {
  const [dd, mm, yyyy] = date.split('-').map(Number);
  return new Date(Date.UTC(yyyy, mm - 1, dd, 0, 0, 0)); // UTC midnight
}

/** Convert dd-mm-yyyy + HH:mm to UTC Date for DB storage */
export function buildDateTime(date: string, time: string): Date {
  const [dd, mm, yyyy] = date.split('-').map(Number);
  const [hh, min] = time.split(':').map(Number);

  // Convert local IST time to UTC for storage
  const local = new Date(yyyy, mm - 1, dd, hh, min, 0); // local browser/server time
  return new Date(local.getTime() - local.getTimezoneOffset() * 60000); // convert to UTC
}

/** Calculate working hours in decimal */
export function calculateWorkingHours(punchIn: Date, punchOut: Date): number {
  const diffMs = punchOut.getTime() - punchIn.getTime();
  return Number((diffMs / (1000 * 60 * 60)).toFixed(2));
}

/** Convert UTC Date to IST hours for status calculation */
function getISTHours(date: Date): number {
  const istDate = new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  return istDate.getHours();
}

/** Calculate attendance status based on punch-in IST time */
export function calculateStatus(punchIn: Date): AttendanceStatus {
  const hour = getISTHours(punchIn);

  if (hour <= OFFICE_START_TIME + GRACE_TIME_HOURS) return AttendanceStatus.PRESENT;
  if (hour > OFFICE_END_TIME) return AttendanceStatus.ABSENT;

  return AttendanceStatus.LATE;
}

/** Determine working type from hours */
export function calculateWorkingType(hours: number): WorkingType {
  if (hours >= OFFICE_WORKING_HOURS) return WorkingType.FULL_TIME;
  if (hours >= OFFICE_WORKING_HOURS / 2) return WorkingType.HALF_DAY;
  return WorkingType.PART_TIME;
}

/** Convert UTC Date to displayable IST time string (HH:mm) */
export function formatISTTime(date?: Date): string {
  if (!date) return '-';
  return new Date(date).toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Kolkata',
  });
}

/** Convert UTC Date to displayable IST date string (dd-mm-yyyy) */
export function formatISTDate(date?: Date): string {
  if (!date) return '-';
  const d = new Date(date).toLocaleString('en-GB', { timeZone: 'Asia/Kolkata' });
  const dt = new Date(d);
  const day = dt.getDate().toString().padStart(2, '0');
  const month = (dt.getMonth() + 1).toString().padStart(2, '0');
  const year = dt.getFullYear();
  return `${day}-${month}-${year}`;
}
