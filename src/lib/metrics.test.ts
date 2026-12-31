import { describe, expect, it } from 'vitest';
import type { ServiceRequest } from '../types';
import { countByCategory, formatDate, summarize } from './metrics';

const fixture: ServiceRequest[] = [
  { id: 'SR-1', category: 'Roads & Streets', region: 'North', status: 'Completed', priority: 'Standard', received: '2026-12-01', responseHours: 4, resolutionHours: 20 },
  { id: 'SR-2', category: 'Roads & Streets', region: 'South', status: 'Open', priority: 'High', received: '2026-12-02', responseHours: 8, resolutionHours: null },
  { id: 'SR-3', category: 'Water & Utilities', region: 'East', status: 'Completed', priority: 'Standard', received: '2026-12-03', responseHours: 6, resolutionHours: 40 },
  { id: 'SR-4', category: 'Water & Utilities', region: 'East', status: 'In progress', priority: 'Standard', received: '2026-12-04', responseHours: 2, resolutionHours: null },
];

describe('summarize', () => {
  it('counts statuses and computes rates from the data', () => {
    const stats = summarize(fixture);
    expect(stats.total).toBe(4);
    expect(stats.completed).toBe(2);
    expect(stats.inProgress).toBe(1);
    expect(stats.open).toBe(1);
    expect(stats.completionRate).toBe(50);
    expect(stats.avgResponseHours).toBe(5); // (4+8+6+2)/4
    expect(stats.avgResolutionHours).toBe(30); // (20+40)/2, completed only
  });

  it('handles an empty list without dividing by zero', () => {
    const stats = summarize([]);
    expect(stats.total).toBe(0);
    expect(stats.completionRate).toBe(0);
    expect(stats.avgResponseHours).toBe(0);
  });
});

describe('countByCategory', () => {
  it('groups totals and completions per category', () => {
    const counts = countByCategory(fixture);
    expect(counts).toEqual([
      { category: 'Roads & Streets', total: 2, completed: 1 },
      { category: 'Water & Utilities', total: 2, completed: 1 },
    ]);
  });
});

describe('formatDate', () => {
  it('formats an ISO date for display', () => {
    expect(formatDate('2026-12-03')).toBe('Dec 3, 2026');
  });
});
