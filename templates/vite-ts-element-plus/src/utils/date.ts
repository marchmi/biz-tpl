import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import relativeTime from 'dayjs/plugin/relativeTime';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.locale('zh-cn');
dayjs.extend(relativeTime);
dayjs.extend(customParseFormat);

export function formatDate(date: string | number | Date, format: string = 'YYYY-MM-DD HH:mm:ss'): string {
  if (!date) return '';
  return dayjs(date).format(format);
}

export function formatDateSimple(date: string | number | Date): string {
  return formatDate(date, 'YYYY-MM-DD');
}

export function formatTime(date: string | number | Date): string {
  return formatDate(date, 'HH:mm:ss');
}

export function fromNow(date: string | number | Date): string {
  return dayjs(date).fromNow();
}

export function isValidDate(date: string): boolean {
  return dayjs(date, ['YYYY-MM-DD', 'YYYY-MM-DD HH:mm:ss', 'YYYY/MM/DD', 'YYYY/MM/DD HH:mm:ss']).isValid();
}

export function getWeekStartEnd(date: Date = new Date()): { start: string; end: string } {
  const current = dayjs(date);
  const start = current.startOf('week').format('YYYY-MM-DD');
  const end = current.endOf('week').format('YYYY-MM-DD');
  return { start, end };
}

export function getMonthStartEnd(date: Date = new Date()): { start: string; end: string } {
  const current = dayjs(date);
  const start = current.startOf('month').format('YYYY-MM-DD');
  const end = current.endOf('month').format('YYYY-MM-DD');
  return { start, end };
}
