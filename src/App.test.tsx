import { fireEvent, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App structure', () => {
  it('renders the landmarks, heading, and skip link', () => {
    render(<App />);

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: /primary/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /regional service operations/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /skip to main content/i }),
    ).toHaveAttribute('href', '#main-content');
  });

  it('computes the stat cards from the dataset', () => {
    render(<App />);

    const totalCard = screen
      .getByRole('heading', { name: /total requests/i })
      .closest('li');
    expect(totalCard).not.toBeNull();
    expect(within(totalCard as HTMLElement).getByText('24')).toBeInTheDocument();

    const rateCard = screen
      .getByRole('heading', { name: /completion rate/i })
      .closest('li');
    // 16 of the 24 sample requests are completed.
    expect(
      within(rateCard as HTMLElement).getByText('67%'),
    ).toBeInTheDocument();
  });

  it('gives the chart an accessible name and summary', () => {
    render(<App />);
    const chart = screen.getByRole('img', { name: /requests by category/i });
    expect(chart).toBeInTheDocument();
    expect(chart.textContent).toMatch(/24 requests in total/i);
  });
});

describe('Requests table filtering', () => {
  it('filters rows by category and announces the count', () => {
    render(<App />);

    expect(screen.getByText(/showing 24 of 24 requests/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^category$/i), {
      target: { value: 'Water & Utilities' },
    });

    expect(screen.getByText(/showing 5 of 24 requests/i)).toBeInTheDocument();
    expect(screen.getByText('SR-1002')).toBeInTheDocument();
    expect(screen.queryByText('SR-1001')).not.toBeInTheDocument();
  });

  it('filters rows by search text', () => {
    render(<App />);

    fireEvent.change(
      screen.getByLabelText(/search by id, region, or category/i),
      { target: { value: 'SR-1016' } },
    );

    expect(screen.getByText(/showing 1 of 24 requests/i)).toBeInTheDocument();
    expect(screen.getByText('SR-1016')).toBeInTheDocument();
  });

  it('shows an empty state when nothing matches', () => {
    render(<App />);

    fireEvent.change(
      screen.getByLabelText(/search by id, region, or category/i),
      { target: { value: 'no-such-request' } },
    );

    expect(
      screen.getByText(/no requests match the current filters/i),
    ).toBeInTheDocument();
  });
});

describe('Accessibility audit', () => {
  it('has no axe-detectable violations in the rendered page', async () => {
    const { container } = render(<App />);
    const results = await axe.run(container);
    expect(results.violations).toEqual([]);
  });
});
