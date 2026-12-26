import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import EventSpotlight from '../EventSpotlight';

const selected = () => screen.getAllByRole('tab').findIndex((t) => t.getAttribute('aria-selected') === 'true');
const progress = () => screen.getByTestId('spotlight-progress');
const swipe = (from, to) => {
  const target = document.querySelector('[role="tabpanel"]');
  fireEvent.touchStart(target, { touches: [{ clientX: from, clientY: 0 }] });
  fireEvent.touchEnd(target, { changedTouches: [{ clientX: to, clientY: 0 }] });
};

describe('EventSpotlight', () => {
  beforeEach(() => render(<EventSpotlight />));

  it('shows the two organized events newest first', () => {
    expect(screen.getAllByRole('tab')).toHaveLength(2);
    expect(screen.getAllByRole('tab')[0]).toHaveTextContent('AWS Student Community Day Dhaka');
    expect(selected()).toBe(0);
  });

  it('advances when the progress bar completes and wraps around', () => {
    [1, 0].forEach((expected) => {
      fireEvent.animationEnd(progress());
      expect(selected()).toBe(expected);
    });
  });

  it('jumps to a clicked tab and restarts the timer, even on the current tab', () => {
    fireEvent.click(screen.getAllByRole('tab')[1]);
    expect(selected()).toBe(1);
    const before = progress();
    fireEvent.click(screen.getAllByRole('tab')[1]);
    expect(progress()).not.toBe(before);
  });

  it('supports arrow keys and prev/next buttons', () => {
    fireEvent.keyDown(screen.getAllByRole('tab')[0], { key: 'ArrowLeft' });
    expect(selected()).toBe(1);
    expect(document.activeElement).toBe(screen.getAllByRole('tab')[1]);
    fireEvent.click(screen.getByRole('button', { name: 'Next event' }));
    expect(selected()).toBe(0);
  });

  it('swipes left and right but ignores small movements', () => {
    swipe(200, 100);
    expect(selected()).toBe(1);
    swipe(100, 120);
    expect(selected()).toBe(1);
    swipe(100, 200);
    expect(selected()).toBe(0);
  });

  it('pauses and resumes with the pause button', () => {
    fireEvent.click(screen.getByRole('button', { name: 'Pause slideshow' }));
    expect(progress().style.animationPlayState).toBe('paused');
    fireEvent.click(screen.getByRole('button', { name: 'Resume slideshow' }));
    expect(progress().style.animationPlayState).toBe('running');
  });
});
