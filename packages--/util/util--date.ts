/**
 * Parses a date string into a Date object.
 * Supports both YYYY-MM-DD and YYMMDD formats for backward compatibility.
 * @param dateValue The date input, which can be a Date object, a date string in YYYY-MM-DD or YYMMDD format, or a number.
 * @returns A Date object if parsing is successful, otherwise null.
 */
export function parseDateYYMMDD(dateValue: string | number | Date): Date | null {
  // If already a Date object, return it
  if (dateValue instanceof Date) {
    return dateValue;
  }
  
  // Convert to string for consistent handling
  const dateStr = String(dateValue);
  
  // Check if it's in YYYY-MM-DD format (ISO 8601)
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const [year, month, day] = dateStr.split('-').map(Number);
    const parsedDate = new Date(year, month - 1, day);
    // Validate if the parsed date is actually valid
    if (parsedDate.getFullYear() === year && parsedDate.getMonth() === month - 1 && parsedDate.getDate() === day) {
      return parsedDate;
    }
  }
  
  // Check if it's in YYMMDD format (6 digits)
  if (/^\d{6}$/.test(dateStr)) {
    const year = parseInt(dateStr.substring(0, 2)) + 2000;
    const month = parseInt(dateStr.substring(2, 4)) - 1; // JS months are 0-based
    const day = parseInt(dateStr.substring(4, 6));
    const parsedDate = new Date(year, month, day);
    // Validate if the parsed date is actually valid (e.g., handles '251301' -> invalid month)
    if (parsedDate.getFullYear() === year && parsedDate.getMonth() === month && parsedDate.getDate() === day) {
      return parsedDate;
    }
  }
  
  // If not a valid format or Date object, return null
  return null;
}

/**
 * Formats a Date object into a YYMMDD string (e.g., '250217' for February 17, 2025).
 * @param date The Date object to format.
 * @returns A YYMMDD string if the date is valid, otherwise an empty string.
 */
export function formatDateYYMMDD(date: Date | null | undefined): string {
  if (!date || !(date instanceof Date) || isNaN(date.valueOf())) {
    return "";
  }
  
  const year = date.getFullYear().toString().slice(-2);
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  
  return `${year}${month}${day}`;
}

/**
 * Formats a Date object into a YYYY-MM-DD string (ISO 8601 format).
 * @param date The Date object to format.
 * @returns A YYYY-MM-DD string if the date is valid, otherwise an empty string.
 */
export function formatDateISO(date: Date | null | undefined): string {
  if (!date || !(date instanceof Date) || isNaN(date.valueOf())) {
    return "";
  }
  
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  
  return `${year}-${month}-${day}`;
}