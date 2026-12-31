import { useId, useState } from 'react';
import type { CategoryCount } from '../lib/metrics';

interface RequestsChartProps {
  data: CategoryCount[];
}

/**
 * Bar chart of requests per category, drawn as hand-built SVG.
 *
 * Accessibility approach (this is the pattern to be able to explain):
 * - The SVG has role="img" and a <title>/<desc> that summarise the
 *   whole chart in words, so a screen reader gets the headline numbers
 *   without having to parse shapes.
 * - Colour is never the only carrier of information: every bar has a
 *   text category label and a text value.
 * - A "View as table" toggle swaps the chart for the same numbers in a
 *   real data table, for anyone who prefers (or needs) the tabular form.
 */
export default function RequestsChart({ data }: RequestsChartProps) {
  const [view, setView] = useState<'chart' | 'table'>('chart');
  const titleId = useId();
  const descId = useId();

  const max = Math.max(...data.map((d) => d.total), 1);
  const totalRequests = data.reduce((sum, d) => sum + d.total, 0);
  const busiest = data.reduce((a, b) => (b.total > a.total ? b : a), data[0]);

  // SVG layout: one horizontal bar per category.
  const rowHeight = 44;
  const labelWidth = 170;
  const chartWidth = 680;
  const barAreaWidth = chartWidth - labelWidth - 60; // room for the value
  const chartHeight = data.length * rowHeight + 8;

  const summary =
    `${totalRequests} requests in total. ` +
    `Busiest category: ${busiest.category} with ${busiest.total}. ` +
    data.map((d) => `${d.category}: ${d.total}`).join('. ') +
    '.';

  return (
    <div className="chart-block">
      <div className="view-toggle" role="group" aria-label="Chart view">
        <button
          type="button"
          aria-pressed={view === 'chart'}
          onClick={() => setView('chart')}
        >
          Chart
        </button>
        <button
          type="button"
          aria-pressed={view === 'table'}
          onClick={() => setView('table')}
        >
          Table
        </button>
      </div>

      {view === 'chart' ? (
        <svg
          className="chart"
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          role="img"
          aria-labelledby={`${titleId} ${descId}`}
        >
          <title id={titleId}>Requests by category</title>
          <desc id={descId}>{summary}</desc>
          {data.map((d, i) => {
            const y = i * rowHeight + 4;
            const barWidth = Math.max((d.total / max) * barAreaWidth, 2);
            return (
              <g key={d.category}>
                <text
                  className="chart-label"
                  x={labelWidth - 10}
                  y={y + 22}
                  textAnchor="end"
                >
                  {d.category}
                </text>
                <rect
                  className="chart-bar"
                  x={labelWidth}
                  y={y + 6}
                  width={barWidth}
                  height={24}
                  rx={4}
                />
                <text
                  className="chart-value"
                  x={labelWidth + barWidth + 10}
                  y={y + 22}
                >
                  {d.total}
                </text>
              </g>
            );
          })}
        </svg>
      ) : (
        <div className="table-wrap">
          <table>
            <caption>Requests by category (same data as the chart)</caption>
            <thead>
              <tr>
                <th scope="col">Category</th>
                <th scope="col">Requests</th>
                <th scope="col">Completed</th>
                <th scope="col">Completion rate</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d) => (
                <tr key={d.category}>
                  <th scope="row">{d.category}</th>
                  <td>{d.total}</td>
                  <td>{d.completed}</td>
                  <td>
                    {d.total === 0
                      ? '—'
                      : `${Math.round((d.completed / d.total) * 100)}%`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
