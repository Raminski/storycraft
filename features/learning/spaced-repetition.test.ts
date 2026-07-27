import { describe, expect, it } from 'vitest';
import { nextReviewDate } from './spaced-repetition';

describe('nextReviewDate', () => {
  const now = new Date('2026-01-15T12:00:00.000Z');

  it('schedules a quick retry after an unsuccessful review', () => {
    const next = nextReviewDate(50, false, now);
    expect(next).toBe('2026-01-16T12:00:00.000Z');
  });

  it('extends the interval as mastery improves', () => {
    expect(nextReviewDate(10, true, now)).toBe('2026-01-17T12:00:00.000Z');
    expect(nextReviewDate(40, true, now)).toBe('2026-01-19T12:00:00.000Z');
    expect(nextReviewDate(70, true, now)).toBe('2026-01-23T12:00:00.000Z');
    expect(nextReviewDate(90, true, now)).toBe('2026-01-31T12:00:00.000Z');
  });
});
