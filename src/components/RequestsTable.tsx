import { useMemo, useState } from 'react';
import { formatDate } from '../lib/metrics';
import type { Category, RequestStatus, ServiceRequest } from '../types';

type SortKey = 'id' | 'category' | 'region' | 'status' | 'received' | 'responseHours';
type SortDirection = 'asc' | 'desc';

interface RequestsTableProps {
  requests: ServiceRequest[];
  categories: Category[];
}

const columns: { key: SortKey; label: string }[] = [
  { key: 'id', label: 'Request' },
  { key: 'category', label: 'Category' },
  { key: 'region', label: 'Region' },
  { key: 'status', label: 'Status' },
  { key: 'received', label: 'Received' },
  { key: 'responseHours', label: 'First response' },
];

/**
 * The full request list with working filters and sortable columns.
 *
 * Accessibility details:
 * - Every filter control has a real <label>.
 * - Sortable headers are <button>s inside <th>, and the sorted column's
 *   <th> carries aria-sort, so assistive tech announces the sort state.
 * - A polite live region announces how many rows the filters produce,
 *   so screen-reader users get feedback without hunting through the table.
 */
export default function RequestsTable({ requests, categories }: RequestsTableProps) {
  const [category, setCategory] = useState<'All' | Category>('All');
  const [status, setStatus] = useState<'All' | RequestStatus>('All');
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<SortKey>('received');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = requests.filter((r) => {
      if (category !== 'All' && r.category !== category) return false;
      if (status !== 'All' && r.status !== status) return false;
      if (
        q &&
        !`${r.id} ${r.region} ${r.category}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];
      const result =
        typeof aValue === 'number' && typeof bValue === 'number'
          ? aValue - bValue
          : String(aValue).localeCompare(String(bValue));
      return sortDirection === 'asc' ? result : -result;
    });
    return sorted;
  }, [requests, category, status, query, sortKey, sortDirection]);

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  }

  return (
    <div>
      <div className="filters">
        <div className="filter-field">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as 'All' | Category)}
          >
            <option value="All">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-status">Status</label>
          <select
            id="filter-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as 'All' | RequestStatus)}
          >
            <option value="All">All statuses</option>
            <option value="Completed">Completed</option>
            <option value="In progress">In progress</option>
            <option value="Open">Open</option>
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-search">Search by ID, region, or category</label>
          <input
            id="filter-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. SR-1016 or North"
          />
        </div>
      </div>

      <p className="result-count" role="status">
        Showing {visible.length} of {requests.length} requests
      </p>

      <div className="table-wrap">
        <table>
          <caption>Service requests for the reporting period</caption>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  aria-sort={
                    sortKey === col.key
                      ? sortDirection === 'asc'
                        ? 'ascending'
                        : 'descending'
                      : undefined
                  }
                >
                  <button
                    type="button"
                    className="sort-button"
                    onClick={() => handleSort(col.key)}
                    aria-label={
                      sortKey === col.key
                        ? `${col.label}, sorted ${
                            sortDirection === 'asc' ? 'ascending' : 'descending'
                          }. Activate to reverse the sort.`
                        : `Sort by ${col.label}`
                    }
                  >
                    {col.label}
                    <span aria-hidden="true" className="sort-indicator">
                      {sortKey === col.key
                        ? sortDirection === 'asc'
                          ? ' ↑'
                          : ' ↓'
                        : ''}
                    </span>
                  </button>
                </th>
              ))}
              <th scope="col">Priority</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 1} className="empty-state">
                  No requests match the current filters. Try clearing the
                  search or choosing a different category or status.
                </td>
              </tr>
            ) : (
              visible.map((r) => (
                <tr key={r.id}>
                  <th scope="row">{r.id}</th>
                  <td>{r.category}</td>
                  <td>{r.region}</td>
                  <td>{r.status}</td>
                  <td>{formatDate(r.received)}</td>
                  <td>{r.responseHours} hrs</td>
                  <td>{r.priority}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
