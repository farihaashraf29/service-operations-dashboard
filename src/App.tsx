import RequestsChart from './components/RequestsChart';
import RequestsTable from './components/RequestsTable';
import StatCard from './components/StatCard';
import { reportingPeriod, serviceRequests } from './data/operations';
import { countByCategory, summarize } from './lib/metrics';
import type { Category } from './types';

function App() {
  const stats = summarize(serviceRequests);
  const byCategory = countByCategory(serviceRequests);
  const categories = byCategory.map((c) => c.category) as Category[];

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <p className="eyebrow">Portfolio project</p>
          <p className="brand">Service Operations Dashboard</p>
          <nav aria-label="Primary">
            <ul className="nav-list">
              <li>
                <a href="#overview">Overview</a>
              </li>
              <li>
                <a href="#by-category">Requests by category</a>
              </li>
              <li>
                <a href="#requests">All requests</a>
              </li>
              <li>
                <a href="#accessibility-notes">Accessibility notes</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="page-shell">
        <section id="overview" aria-labelledby="overview-heading">
          <h1 id="overview-heading">Regional service operations</h1>
          <p className="lede">
            Requests handled by a regional service operations team during{' '}
            {reportingPeriod}. The figures below are computed from the sample
            dataset in this project — the same numbers drive the summary
            cards, the chart, and the request table.
          </p>

          <ul className="stat-grid" aria-label="Summary statistics">
            <StatCard
              label="Total requests"
              value={String(stats.total)}
              detail={`Received between ${reportingPeriod}.`}
            />
            <StatCard
              label="Completion rate"
              value={`${stats.completionRate}%`}
              detail={`${stats.completed} of ${stats.total} requests completed; ${stats.inProgress} in progress and ${stats.open} still open.`}
            />
            <StatCard
              label="Average first response"
              value={`${stats.avgResponseHours} hrs`}
              detail={`Completed requests took ${stats.avgResolutionHours} hours to resolve on average.`}
            />
          </ul>
        </section>

        <section id="by-category" aria-labelledby="by-category-heading">
          <h2 id="by-category-heading">Requests by category</h2>
          <RequestsChart data={byCategory} />
        </section>

        <section id="requests" aria-labelledby="requests-heading">
          <h2 id="requests-heading">All requests</h2>
          <RequestsTable requests={serviceRequests} categories={categories} />
        </section>

        <section
          id="accessibility-notes"
          aria-labelledby="accessibility-heading"
        >
          <h2 id="accessibility-heading">Accessibility notes</h2>
          <ul>
            <li>Skip link jumps directly to the main content region.</li>
            <li>
              Landmarks use header, nav, main, and labelled sections, so the
              page can be navigated by region or by heading.
            </li>
            <li>
              The chart is an SVG with a text summary and a one-click table
              alternative showing the same numbers.
            </li>
            <li>
              The request table has labelled filters, sortable columns that
              announce their sort state, and a live region that reports how
              many rows the filters produce.
            </li>
            <li>
              Every interactive element is reachable by keyboard and keeps a
              visible focus outline.
            </li>
            <li>
              An automated axe-core check runs in the test suite; colour
              contrast and layout were checked against WCAG AA targets.
            </li>
          </ul>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          Portfolio project by Fariha B Ashraf. Sample data only — not a live
          operations system. Started December 2026.
        </p>
      </footer>
    </>
  );
}

export default App;
