// Public Google appointment schedules only. Empty offers use manual confirmation.
const training = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0YjUvsTAlVuhxKbx4QhykIvslEidDapIcZt9_EgipigEJIffLYO3rVQKUbB8xSctE7-0urFzeA';

export const calendars = {
  personal: training,
  duo: training,
  moms: training,
  group: '',
  'kids-5': training,
  'kids-10': training,
  'kids-15': training
};

export const revolut = 'https://revolut.me/gruneagrune/pocket/ymImpycfhL';

export function calendarFor(id, links = calendars) {
  try {
    const url = new URL(links[id]);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    if (url.hostname === 'calendar.app.google' && /^\/[\w-]+\/?$/.test(url.pathname)) return url.href;
    if (url.hostname === 'calendar.google.com' &&
        /^\/calendar\/(?:u\/\d+\/)?appointments\/schedules\/[\w-]+\/?$/.test(url.pathname)) return url.href;
  } catch {
    return null;
  }
  return null;
}
