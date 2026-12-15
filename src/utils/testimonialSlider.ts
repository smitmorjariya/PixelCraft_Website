import type { TestimonialItem } from '../types';

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function getNextSlideIndex(current: number, total: number): number {
  if (total <= 1) return 0;
  return (current + 1) % total;
}

export function getPrevSlideIndex(current: number, total: number): number {
  if (total <= 1) return 0;
  return (current - 1 + total) % total;
}

export function getSlideDirection(
  fromIndex: number,
  toIndex: number,
  total: number
): 1 | -1 {
  if (total <= 1 || fromIndex === toIndex) return 1;
  if (fromIndex === total - 1 && toIndex === 0) return 1;
  if (fromIndex === 0 && toIndex === total - 1) return -1;
  return toIndex > fromIndex ? 1 : -1;
}

export function formatSlideNumber(num: number): string {
  return String(Math.max(1, num)).padStart(2, '0');
}

export function formatSlideCounter(currentIndex: number, total: number): string {
  if (total <= 0) return '00 / 00';
  const safeCurrent = clampSlideIndex(currentIndex, total) + 1;
  return `${formatSlideNumber(safeCurrent)} / ${formatSlideNumber(total)}`;
}

export function hasClientFeedback(item: Pick<TestimonialItem, 'feedback'>): boolean {
  return typeof item.feedback === 'string' && item.feedback.trim().length > 0;
}
