import { render, screen, within } from '@testing-library/react';
import SelectedWorkSection from '@/components/work/SelectedWorkSection';
import StatementBand from '@/components/band/StatementBand';

beforeEach(() => {
  globalThis.IntersectionObserver = class { observe() {} disconnect() {} };
});

test('RepForge is the featured card, with its live app and both screenshots', () => {
  render(<SelectedWorkSection />);
  const repforgeCard = screen.getByRole('article', { name: 'RepForge' });
  expect(within(repforgeCard).getByRole('link', { name: 'Open the app' })).toHaveAttribute('href', 'https://repforge-khgz.vercel.app');
  expect(within(repforgeCard).getByRole('link', { name: 'Code on GitHub' })).toHaveAttribute('href', 'https://github.com/pranoww/repforge');
  expect(within(repforgeCard).getAllByRole('img')).toHaveLength(2);
});

test('the other cards link only to their GitHub repo, in a new tab', () => {
  render(<SelectedWorkSection />);
  const jobscoutLinkList = within(screen.getByRole('article', { name: 'jobscout' })).getAllByRole('link');
  expect(jobscoutLinkList).toHaveLength(1);
  expect(jobscoutLinkList[0]).toHaveAttribute('href', 'https://github.com/pranoww/jobscout');
  expect(jobscoutLinkList[0]).toHaveAttribute('target', '_blank');
});

test('jobscout shows its screenshot and Skin Care AI shows its chat preview', () => {
  render(<SelectedWorkSection />);
  expect(within(screen.getByRole('article', { name: 'jobscout' })).getByRole('img')).toHaveAttribute('alt', expect.stringMatching(/Scrape screen/));
  expect(within(screen.getByRole('article', { name: 'Skin Care AI' })).getByText(/Voice reply playing/)).toBeInTheDocument();
});

test('statement band shows its three numbers', () => {
  render(<StatementBand />);
  expect(screen.getByText(/gray cat in charge of quality/)).toBeInTheDocument();
  expect(screen.getByText('opens instantly')).toBeInTheDocument();
});
