import { describe, expect, it } from 'vitest';
import type { Exercise, Skill } from '@/types/domain';
import { SKILLS } from '@/types/domain';
import { selectDailyExercises } from './daily-lesson';

const exercise = (overrides: Partial<Exercise> & Pick<Exercise, 'id' | 'targetSkill'>): Exercise => ({
  id: overrides.id,
  slug: overrides.id,
  title: overrides.id,
  targetSkill: overrides.targetSkill,
  secondarySkills: [],
  difficulty: overrides.difficulty ?? 1,
  mode: 'micro-scene',
  objective: 'Test objective',
  prompt: 'Test prompt',
  constraints: [],
  minimumWords: 50,
  maximumWords: 150,
  estimatedMinutes: 5,
  xpBase: 10,
  active: overrides.active ?? true,
  lessonId: 'test-lesson',
});

function skillSignals(overrides: Partial<Record<Skill, number>> = {}) {
  return Object.fromEntries(SKILLS.map((skill) => [skill, overrides[skill] ?? 50])) as Record<
    Skill,
    number
  >;
}

describe('selectDailyExercises', () => {
  const exercises = [
    exercise({ id: 'obs-1', targetSkill: 'observation' }),
    exercise({ id: 'dia-1', targetSkill: 'dialogue' }),
    exercise({ id: 'voice-1', targetSkill: 'voice' }),
    exercise({ id: 'scene-1', targetSkill: 'scene' }),
  ];

  it('returns up to three exercises', () => {
    const selected = selectDailyExercises({
      exercises,
      skillSignals: skillSignals(),
      recentlyCompletedIds: [],
    });
    expect(selected.length).toBeLessThanOrEqual(3);
    expect(selected.length).toBeGreaterThan(0);
  });

  it('starts with the weakest skill when possible', () => {
    const selected = selectDailyExercises({
      exercises,
      skillSignals: skillSignals({ observation: 10, dialogue: 90 }),
      recentlyCompletedIds: [],
    });
    expect(selected[0]?.targetSkill).toBe('observation');
  });

  it('avoids recently completed exercises when enough alternatives exist', () => {
    const selected = selectDailyExercises({
      exercises,
      skillSignals: skillSignals(),
      recentlyCompletedIds: ['obs-1'],
    });
    expect(selected.some((item) => item.id === 'obs-1')).toBe(false);
  });

  it('falls back to active exercises when everything was recently completed', () => {
    const selected = selectDailyExercises({
      exercises,
      skillSignals: skillSignals(),
      recentlyCompletedIds: exercises.map((item) => item.id),
    });
    expect(selected.length).toBeGreaterThan(0);
  });
});
