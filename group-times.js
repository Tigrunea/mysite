// Use Vienna wall time even when the visitor is in a different time zone.
export const firstFriday = '2027-01-22';
export function groupDates(viennaNow, start = firstFriday) {
  const localDate = viennaNow.slice(0, 10);
  const cursor = new Date((start > localDate ? start : localDate) + 'T12:00:00Z');
  cursor.setUTCDate(cursor.getUTCDate() + (5 - cursor.getUTCDay() + 7) % 7);
  const dates = [];
  while (dates.length < 8) {
    const day = cursor.toISOString().slice(0, 10);
    if (day + ' 17:30' > viennaNow) dates.push(day);
    cursor.setUTCDate(cursor.getUTCDate() + 7);
  }
  return dates;
}
