import { describe, expect, it } from 'vitest';
import type { Exercise, SkillProgress } from '@/types/domain';
import { selectDailyPractice } from './adaptive-selector';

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

describe('selectDailyPractice', () => {
  const exercises = [
    exercise({ id: 'weak-a', targetSkill: 'observation', difficulty: 1 }),
    exercise({ id: 'weak-b', targetSkill: 'observation', difficulty: 2 }),
    exercise({ id: 'strong-a', targetSkill: 'dialogue', difficulty: 1 }),
    exercise({ id: 'strong-b', targetSkill: 'voice', difficulty: 3 }),
  ];

  const progress: SkillProgress[] = [
    { skill: 'observation', signal: 20, xp: 0, level: 1, mastery: 0, attempts: 0 },
    { skill: 'dialogue', signal: 80, xp: 0, level: 1, mastery: 0, attempts: 0 },
    { skill: 'voice', signal: 70, xp: 0, level: 1, mastery: 0, attempts: 0 },
  ];

  it('returns the requested number of active exercises', () => {
    const selected = selectDailyPractice({ exercises, progress, recentIds: [], count: 2 });
    expect(selected).toHaveLength(2);
    expect(selected.every((item) => item.active)).toBe(true);
  });

  it('prioritises weaker skills over stronger ones', () => {
    const selected = selectDailyPractice({ exercises, progress, recentIds: [] });
    expect(selected[0]?.targetSkill).toBe('observation');
  });

  it('deprioritises recently completed exercises', () => {
    const withoutRecent = selectDailyPractice({ exercises, progress, recentIds: [] });
    const withRecent = selectDailyPractice({
      exercises,
      progress,
      recentIds: [withoutRecent[0]!.id],
    });

    expect(withRecent[0]?.id).not.toBe(withoutRecent[0]?.id);
  });
});
