import type { Category, ServiceRequest } from '../types';

/**
 * Pure functions that turn the raw request list into the numbers the
 * dashboard displays. They live outside the components so they can be
 * unit-tested on their own and reused by the cards, the chart, and the
 * chart's data-table alternative.
 */

export interface SummaryStats {
  total: number;
  completed: number;
  inProgress: number;
  open: number;
  /** Completed as a percentage of total, rounded to a whole number. */
  completionRate: number;
  /** Mean first-response time in hours, one decimal place. */
  avgResponseHours: number;
  /** Mean resolution time in hours for completed requests, one decimal. */
  avgResolutionHours: number;
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function summarize(requests: ServiceRequest[]): SummaryStats {
  const total = requests.length;
  const completedRows = requests.filter((r) => r.status === 'Completed');
  const completed = completedRows.length;
  const inProgress = requests.filter((r) => r.status === 'In progress').length;
  const open = total - completed - inProgress;

  const avgResponseHours =
    total === 0
      ? 0
      : round1(
          requests.reduce((sum, r) => sum + r.responseHours, 0) / total,
        );

  const avgResolutionHours =
    completed === 0
      ? 0
      : round1(
          completedRows.reduce(
            (sum, r) => sum + (r.resolutionHours ?? 0),
            0,
          ) / completed,
        );

  return {
    total,
    completed,
    inProgress,
    open,
    completionRate: total === 0 ? 0 : Math.round((completed / total) * 100),
    avgResponseHours,
    avgResolutionHours,
  };
}

export interface CategoryCount {
  category: Category;
  total: number;
  completed: number;
}

/** Counts per category, in the order categories first appear in the data. */
export function countByCategory(requests: ServiceRequest[]): CategoryCount[] {
  const byCategory = new Map<Category, CategoryCount>();
  for (const request of requests) {
    const entry = byCategory.get(request.category) ?? {
      category: request.category,
      total: 0,
      completed: 0,
    };
    entry.total += 1;
    if (request.status === 'Completed') entry.completed += 1;
    byCategory.set(request.category, entry);
  }
  return [...byCategory.values()];
}

/** "2026-12-03" -> "Dec 3, 2026" (parsed by hand to avoid timezone drift). */
export function formatDate(iso: string): string {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  const [year, month, day] = iso.split('-').map(Number);
  return `${months[month - 1]} ${day}, ${year}`;
}
