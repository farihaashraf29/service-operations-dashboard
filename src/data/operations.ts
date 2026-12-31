import type { ServiceRequest } from '../types';

/**
 * Sample dataset: service requests received by a regional service
 * operations team during December 2026.
 *
 * This is realistic *sample* data written by hand for this portfolio
 * project — it is not connected to a live system. Keeping it in one
 * module means a real API response could replace it later without
 * touching the components.
 */
export const serviceRequests: ServiceRequest[] = [
  { id: 'SR-1001', category: 'Roads & Streets', region: 'North', status: 'Completed', priority: 'Standard', received: '2026-12-01', responseHours: 4.5, resolutionHours: 30 },
  { id: 'SR-1002', category: 'Water & Utilities', region: 'Central', status: 'Completed', priority: 'High', received: '2026-12-01', responseHours: 1.5, resolutionHours: 9 },
  { id: 'SR-1003', category: 'Permits & Licensing', region: 'East', status: 'Completed', priority: 'Standard', received: '2026-12-02', responseHours: 7, resolutionHours: 52 },
  { id: 'SR-1004', category: 'Parks & Facilities', region: 'South', status: 'Completed', priority: 'Standard', received: '2026-12-03', responseHours: 6, resolutionHours: 41 },
  { id: 'SR-1005', category: 'Roads & Streets', region: 'Central', status: 'Completed', priority: 'High', received: '2026-12-04', responseHours: 2, resolutionHours: 15 },
  { id: 'SR-1006', category: 'Public Safety Support', region: 'North', status: 'Completed', priority: 'High', received: '2026-12-05', responseHours: 1, resolutionHours: 6 },
  { id: 'SR-1007', category: 'Water & Utilities', region: 'South', status: 'In progress', priority: 'High', received: '2026-12-06', responseHours: 3, resolutionHours: null },
  { id: 'SR-1008', category: 'Roads & Streets', region: 'East', status: 'Completed', priority: 'Standard', received: '2026-12-07', responseHours: 8, resolutionHours: 63 },
  { id: 'SR-1009', category: 'Permits & Licensing', region: 'Central', status: 'In progress', priority: 'Standard', received: '2026-12-08', responseHours: 9.5, resolutionHours: null },
  { id: 'SR-1010', category: 'Parks & Facilities', region: 'North', status: 'Completed', priority: 'Standard', received: '2026-12-09', responseHours: 5, resolutionHours: 28 },
  { id: 'SR-1011', category: 'Water & Utilities', region: 'East', status: 'Completed', priority: 'Standard', received: '2026-12-10', responseHours: 6.5, resolutionHours: 37 },
  { id: 'SR-1012', category: 'Public Safety Support', region: 'South', status: 'Completed', priority: 'High', received: '2026-12-11', responseHours: 1.25, resolutionHours: 8 },
  { id: 'SR-1013', category: 'Roads & Streets', region: 'South', status: 'In progress', priority: 'Standard', received: '2026-12-12', responseHours: 10, resolutionHours: null },
  { id: 'SR-1014', category: 'Permits & Licensing', region: 'North', status: 'Completed', priority: 'Standard', received: '2026-12-13', responseHours: 4, resolutionHours: 33 },
  { id: 'SR-1015', category: 'Parks & Facilities', region: 'Central', status: 'Open', priority: 'Standard', received: '2026-12-15', responseHours: 14, resolutionHours: null },
  { id: 'SR-1016', category: 'Water & Utilities', region: 'North', status: 'Completed', priority: 'High', received: '2026-12-16', responseHours: 2.5, resolutionHours: 12 },
  { id: 'SR-1017', category: 'Roads & Streets', region: 'North', status: 'Completed', priority: 'Standard', received: '2026-12-17', responseHours: 5.5, resolutionHours: 44 },
  { id: 'SR-1018', category: 'Public Safety Support', region: 'East', status: 'In progress', priority: 'High', received: '2026-12-18', responseHours: 2, resolutionHours: null },
  { id: 'SR-1019', category: 'Permits & Licensing', region: 'South', status: 'Completed', priority: 'Standard', received: '2026-12-19', responseHours: 8.5, resolutionHours: 58 },
  { id: 'SR-1020', category: 'Parks & Facilities', region: 'East', status: 'Completed', priority: 'Standard', received: '2026-12-21', responseHours: 7.5, resolutionHours: 49 },
  { id: 'SR-1021', category: 'Water & Utilities', region: 'Central', status: 'Open', priority: 'High', received: '2026-12-22', responseHours: 11, resolutionHours: null },
  { id: 'SR-1022', category: 'Roads & Streets', region: 'Central', status: 'Open', priority: 'Standard', received: '2026-12-23', responseHours: 16, resolutionHours: null },
  { id: 'SR-1023', category: 'Public Safety Support', region: 'Central', status: 'Completed', priority: 'High', received: '2026-12-24', responseHours: 1.75, resolutionHours: 10 },
  { id: 'SR-1024', category: 'Permits & Licensing', region: 'East', status: 'Open', priority: 'Standard', received: '2026-12-28', responseHours: 20, resolutionHours: null },
];

/** The reporting period covered by the sample data, for display in the UI. */
export const reportingPeriod = 'December 1–28, 2026';
