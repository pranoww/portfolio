import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import JourneySection from '@/components/journey/JourneySection';
import AboutSection from '@/components/about/AboutSection';
import ContactSection from '@/components/contact/ContactSection';

let observerCallbackList = [];
beforeEach(() => {
  observerCallbackList = [];
  globalThis.IntersectionObserver = class {
    constructor(callback) { observerCallbackList.push(callback); }
    observe() {}
    disconnect() {}
  };
});

test('the journey chat shows one step at a time: quick replies jump to a step, "Next question" walks through them', async () => {
  render(<JourneySection />);
  expect(screen.getByText('So how did he end up building all this?')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 3, name: 'Data analytics' })).toBeInTheDocument();
  expect(screen.queryByText('Nov 2025 to Jan 2026')).not.toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'First job' }));
  expect(screen.getByText('Nov 2025 to Jan 2026')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'First job' })).toHaveAttribute('aria-pressed', 'true');

  await userEvent.click(screen.getByRole('button', { name: 'Next question' }));
  expect(screen.getByRole('heading', { level: 3, name: 'Software Developer, Full-Stack' })).toBeInTheDocument();
  expect(screen.getByText('Feb 2026 to now')).toBeInTheDocument();
});

test('the journey is told as a chat, and "Ask Simbha more" opens his real chat', async () => {
  const openRequestList = [];
  const rememberOpenRequest = () => openRequestList.push(true);
  window.addEventListener('simbha:open-chat', rememberOpenRequest);
  render(<JourneySection />);
  expect(screen.getByText('So how did he end up building all this?')).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Ask Simbha more' }));
  expect(openRequestList).toHaveLength(1);
  window.removeEventListener('simbha:open-chat', rememberOpenRequest);
});

test('opening the cat bed sends the corner cat to it, and closing it sends him back', async () => {
  const bedViewList = [];
  const rememberBedView = event => bedViewList.push(event.detail.isLookingAtBed);
  window.addEventListener('simbha:bed', rememberBedView);
  render(<AboutSection />);
  act(() => observerCallbackList.forEach(callback => callback([{ isIntersecting: true }])));
  bedViewList.length = 0;
  await userEvent.click(screen.getByRole('button', { name: 'Peek at the bed' }));
  expect(screen.getByText('Occupied. Told you.')).toBeInTheDocument();
  expect(bedViewList).toEqual([true]);
  await userEvent.click(screen.getByRole('button', { name: 'Leave him be' }));
  expect(bedViewList).toEqual([true, false]);
  window.removeEventListener('simbha:bed', rememberBedView);
});

test('contact section has the email link and the form', () => {
  render(<ContactSection />);
  expect(screen.getByRole('link', { name: 'pranavlande555@gmail.com' })).toHaveAttribute('href', 'mailto:pranavlande555@gmail.com');
  expect(screen.getByRole('button', { name: /send message/i })).toBeInTheDocument();
});
