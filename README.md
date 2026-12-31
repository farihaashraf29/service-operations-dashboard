# Accessible Service Operations Dashboard

> **Project status:** Working application, built December 2026. All data is realistic sample data written for this project — it is not connected to a live system.
>
> **Repository:** https://github.com/farihaashraf29/service-operations-dashboard

## Problem

Operations dashboards are usually built visual-first: charts a screen reader cannot read, tables made of styled divs, filters with no labels, and focus outlines removed by CSS resets. The result looks polished and is unusable for a large group of people.

This project builds the same kind of dashboard the other way around: semantic structure, keyboard navigation, and accessible data presentation first — with the numbers, chart, and table all driven by one dataset so the page can never disagree with itself.

## What I built

A single-page dashboard for a regional service operations team (December 2026 reporting period):

- **Summary stat cards computed from the data** — total requests (24), completion rate, and average first-response time. Nothing is hard-coded; change the dataset and every number on the page updates.
- **An accessible bar chart** (requests by category) drawn as hand-built SVG with a text title/description summary, plus a **Chart/Table toggle** that swaps the chart for the same numbers in a real data table.
- **A filterable, sortable request table** — filter by category and status, search by ID/region/category, and sort any column. Sort state is exposed with `aria-sort`, and a polite live region announces "Showing X of 24 requests" whenever filters change.
- **Accessibility built in, not bolted on** — skip link, landmarks (`header`/`nav`/`main`/labelled sections/`footer`), visible focus states, labelled form controls, real table markup with captions and scoped headers, and WCAG AA-checked colours.
- **Automated checks** — an axe-core audit runs in the test suite alongside unit tests for the metric calculations and interaction tests for the filtering.

## Architecture (short)

```
src/
  types.ts                  Shared TypeScript types (ServiceRequest, Category, …)
  data/operations.ts        The sample dataset — the single source of truth
  lib/metrics.ts            Pure functions: summarize(), countByCategory(), formatDate()
  components/
    StatCard.tsx            One summary statistic
    RequestsChart.tsx       SVG bar chart + table alternative (toggle)
    RequestsTable.tsx       Filters, search, sorting, live result count
  App.tsx                   Page composition: landmarks, sections, wiring
```

The key decision: **components never compute or hard-code numbers.** They receive the dataset, call the pure functions in `lib/metrics.ts`, and render the results. That keeps the cards, chart, and table consistent, and makes the business logic testable without rendering anything. A real API could replace `data/operations.ts` later without touching a component.

The chart is hand-built SVG rather than a charting library so that every element is under my control — the SVG carries `role="img"` with a `<title>` and `<desc>` that summarise the whole chart in words, and the table toggle exists because a table is still the most accessible way to present exact values.

## Tech stack

- **React 19 + TypeScript**, built with **Vite**
- **Plain CSS** (no framework) — chosen deliberately so every style, including focus states, is visible and explainable
- **Vitest + React Testing Library** (jsdom) for unit and interaction tests
- **axe-core** for automated accessibility auditing in the test suite
- **ESLint** with `eslint-plugin-jsx-a11y`, React Hooks, and TypeScript rules

## How to run

```bash
npm install && npm run dev
```

Then open the local URL Vite prints. Other scripts:

```bash
npm test        # Run the full test suite (unit, interaction, axe audit)
npm run build   # Type-check and produce the production build in dist/
npm run lint    # ESLint, including jsx-a11y rules
npm run preview # Serve the production build locally
```

## Tests

11 tests, all passing:

- **`lib/metrics.test.ts`** — the metric math: status counts, completion rate, averages (including the empty-list case), per-category grouping, date formatting.
- **`App.test.tsx`** — the rendered page: landmarks and skip link exist, stat cards show the values computed from the real dataset, the chart exposes an accessible name and summary, category/search filters narrow the table and update the announced count, an empty state appears when nothing matches.
- **axe audit** — the full rendered page is run through axe-core and must report zero violations. (jsdom cannot evaluate colour contrast, so contrast was verified separately against the palette values; axe covers structure, ARIA, names, and semantics here.)

## How AI tools were used

This project was built with AI assistance (Claude Code / Copilot-style tooling) for scaffolding, drafting code, and generating test scaffolding. **Design decisions, data modelling, accessibility choices, and verification are the author's own:** every AI-produced change was reviewed, the build and full test suite were run and read by the author, and the accessibility patterns (chart summary + table alternative, `aria-sort`, live-region counts) were chosen deliberately rather than accepted by default. Where AI output was wrong or generic, it was rewritten — see `BUILD-NOTES.md` for the working record.

## What I learned / what's next

**Learned:** computing every displayed number from one dataset through pure functions makes a dashboard dramatically easier to test; the hardest accessibility problems are not exotic — they are unlabelled controls, missing sort state, and charts with no text equivalent.

**Next:**
1. Deploy (Vercel) and add the live-demo and GitHub links here.
2. Add a second chart view (completion by category) behind the same accessible pattern.
3. Add a request detail view with routing, preserving landmark and focus behaviour.
4. Connect the companion CI/CD project (GitHub Actions + Jenkins pipeline) so this app ships through it.
