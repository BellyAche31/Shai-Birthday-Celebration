import { invitationConfig } from '../config';

const EVENT_HOURS = 5;

/** Commas and semicolons are value separators in iCalendar; an unescaped
 *  comma in the address makes some parsers truncate the field. */
function escapeText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/([,;])/g, '\\$1')
    .replace(/\r?\n/g, '\\n');
}

/** Floating local time — no trailing Z and no VTIMEZONE, so the event shows at
 *  the stated hour on the guest's calendar rather than shifting out of
 *  Philippine time. */
function floatingStamp(date: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}${p(date.getMonth() + 1)}${p(date.getDate())}` +
    `T${p(date.getHours())}${p(date.getMinutes())}${p(date.getSeconds())}`
  );
}

function utcStamp(date: Date): string {
  return `${date.toISOString().replace(/[-:]/g, '').split('.')[0]}Z`;
}

export function buildIcs(summary: string): Blob {
  const start = new Date(invitationConfig.eventDate);
  const end = new Date(start.getTime() + EVENT_HOURS * 60 * 60 * 1000);
  const location = `${invitationConfig.venue}, ${invitationConfig.address}`;
  const description = `${summary} — ${invitationConfig.venue}. Formal attire. Please do not wear black or gold.`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Shai Birthday Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:shai-birthday-${start.getTime()}@invitation`,
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${floatingStamp(start)}`,
    `DTEND:${floatingStamp(end)}`,
    `SUMMARY:${escapeText(summary)}`,
    `LOCATION:${escapeText(location)}`,
    `DESCRIPTION:${escapeText(description)}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeText(summary)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return new Blob([`${lines.join('\r\n')}\r\n`], { type: 'text/calendar;charset=utf-8' });
}

export function downloadIcs(summary: string, filename = 'shai-birthday.ics'): void {
  const url = URL.createObjectURL(buildIcs(summary));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Revoked on the next turn of the loop: revoking synchronously can cancel
  // the download in some browsers.
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}
