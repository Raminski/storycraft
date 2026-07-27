import { describe, expect, it } from 'vitest';
import {
  createDefaultProgress,
  levelFromXp,
  updateSkillProgress,
  xpForSubmission,
} from './engine';

describe('levelFromXp', () => {
  it('returns level 1 at zero XP', () => {
    expect(levelFromXp(0)).toBe(1);
  });

  it('increases with accumulated XP', () => {
    expect(levelFromXp(40)).toBe(2);
    expect(levelFromXp(160)).toBe(3);
  });
});

describe('xpForSubmission', () => {
  it('includes difficulty, score and revision bonus', () => {
    const base = xpForSubmission(10, 2, 4, false);
    const revised = xpForSubmission(10, 2, 4, true);
    expect(base).toBe(10 + 4 + 8);
    expect(revised).toBe(base + 5);
  });
});

describe('updateSkillProgress', () => {
  it('updates signal, xp, level and attempts', () => {
    const start = createDefaultProgress('observation');
    const next = updateSkillProgress(start, 5, 12);

    expect(next.attempts).toBe(1);
    expect(next.xp).toBe(12);
    expect(next.signal).toBeGreaterThan(start.signal);
    expect(next.level).toBe(levelFromXp(12));
    expect(next.mastery).toBeGreaterThan(0);
  });

  it('uses a lower learning rate after three attempts', () => {
    const early = updateSkillProgress(createDefaultProgress('dialogue'), 1, 10);
    const late = updateSkillProgress(
      { ...createDefaultProgress('dialogue'), attempts: 3, signal: 50 },
      1,
      10,
    );

    expect(Math.abs(50 - early.signal)).toBeGreaterThan(Math.abs(50 - late.signal));
  });
});

describe('createDefaultProgress', () => {
  it('starts each skill at a neutral signal', () => {
    const progress = createDefaultProgress('voice');
    expect(progress).toEqual({
      skill: 'voice',
      signal: 50,
      xp: 0,
      level: 1,
      mastery: 0,
      attempts: 0,
    });
  });
});
