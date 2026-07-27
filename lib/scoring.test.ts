import { describe, expect, it } from 'vitest';
import {
  calculateExerciseXp,
  calculateLevel,
  clamp,
  updateSkillSignal,
} from './scoring';

describe('clamp', () => {
  it('keeps values within bounds', () => {
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(-1, 0, 10)).toBe(0);
    expect(clamp(15, 0, 10)).toBe(10);
  });
});

describe('calculateLevel', () => {
  it('returns level 1 at zero XP', () => {
    expect(calculateLevel(0)).toBe(1);
  });

  it('increases level as XP grows', () => {
    expect(calculateLevel(100)).toBe(2);
    expect(calculateLevel(400)).toBe(3);
  });
});

describe('calculateExerciseXp', () => {
  it('awards higher XP for harder exercises and better scores', () => {
    const easy = calculateExerciseXp({
      difficulty: 1,
      targetSkillScore: 3,
      constraintScore: 3,
      clarityScore: 3,
      revised: false,
    });
    const hard = calculateExerciseXp({
      difficulty: 5,
      targetSkillScore: 5,
      constraintScore: 5,
      clarityScore: 5,
      revised: false,
    });
    expect(hard).toBeGreaterThan(easy);
  });

  it('adds a revision bonus', () => {
    const base = calculateExerciseXp({
      difficulty: 2,
      targetSkillScore: 4,
      constraintScore: 4,
      clarityScore: 4,
      revised: false,
    });
    const revised = calculateExerciseXp({
      difficulty: 2,
      targetSkillScore: 4,
      constraintScore: 4,
      clarityScore: 4,
      revised: true,
    });
    expect(revised).toBe(base + 3);
  });
});

describe('updateSkillSignal', () => {
  it('moves signal toward the latest rubric score', () => {
    expect(updateSkillSignal(50, 5)).toBeGreaterThan(50);
    expect(updateSkillSignal(50, 1)).toBeLessThan(50);
  });

  it('clamps signal between 0 and 100', () => {
    expect(updateSkillSignal(0, 1)).toBeGreaterThanOrEqual(0);
    expect(updateSkillSignal(100, 5)).toBeLessThanOrEqual(100);
  });
});
