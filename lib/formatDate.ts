import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

/**
 * Format tanggal menjadi "X minutes ago", "2 hours ago", dsb.
 */
export function formatRelativeTime(date: string): string {
  return dayjs(date).fromNow();
}

/**
 * Format tanggal menjadi format standar: "22 Mar 2026"
 */
export function formatDate(date: string): string {
  return dayjs(date).format('DD MMM YYYY');
}

/**
 * Format tanggal+jam: "22 Mar 2026, 14:30"
 */
export function formatDateTime(date: string): string {
  return dayjs(date).format('DD MMM YYYY, HH:mm');
}
