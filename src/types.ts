/**
 * Shared types for the service-operations dashboard.
 *
 * The domain is deliberately small and neutral: a regional service
 * operations team tracking incoming service requests.
 */

export type Category =
  | 'Roads & Streets'
  | 'Water & Utilities'
  | 'Parks & Facilities'
  | 'Public Safety Support'
  | 'Permits & Licensing';

export type Region = 'North' | 'Central' | 'South' | 'East';

export type RequestStatus = 'Completed' | 'In progress' | 'Open';

export type Priority = 'Standard' | 'High';

export interface ServiceRequest {
  /** Human-friendly reference number, e.g. "SR-1001". */
  id: string;
  category: Category;
  region: Region;
  status: RequestStatus;
  priority: Priority;
  /** ISO date the request was received, e.g. "2026-12-03". */
  received: string;
  /** Hours until the team first responded. */
  responseHours: number;
  /** Hours until resolution, or null while the request is still open. */
  resolutionHours: number | null;
}
