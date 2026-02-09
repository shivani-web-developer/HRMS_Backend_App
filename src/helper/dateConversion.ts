// src/common/helpers/dateConversion.ts
export function parseDDMMYYYY(dateStr: string): Date {
  if (!dateStr) {
    throw new Error('Joining date is required');
  }

  // Strict format check: DD-MM-YYYY
  const regex = /^(\d{2})-(\d{2})-(\d{4})$/;
  const match = dateStr.match(regex);

  if (!match) {
    throw new Error('Invalid date format. Expected DD-MM-YYYY');
  }

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);

  const date = new Date(Date.UTC(year, month - 1, day));

  // Final validation (invalid dates like 32-13-2024)
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date value');
  }

  return date;
}
