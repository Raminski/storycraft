import type { Exercise, Skill } from "../types/domain";

type SkillSignal = Record<Skill, number>;

export function selectDailyExercises(input: {
  exercises: Exercise[];
  skillSignals: SkillSignal;
  recentlyCompletedIds: string[];
}): Exercise[] {
  const active = input.exercises.filter((exercise) => exercise.active);
  const recent = new Set(input.recentlyCompletedIds);
  const available = active.filter((exercise) => !recent.has(exercise.id));
  const pool = available.length >= 3 ? available : active;

  const weakestSkill = (Object.entries(input.skillSignals) as [Skill, number][]).sort(
    (a, b) => a[1] - b[1],
  )[0]?.[0];

  const chosen: Exercise[] = [];
  const weakExercise = pool.find((exercise) => exercise.targetSkill === weakestSkill);
  if (weakExercise) chosen.push(weakExercise);

  for (const exercise of pool) {
    if (chosen.length >= 3) break;
    if (chosen.some((item) => item.id === exercise.id)) continue;
    if (chosen.some((item) => item.targetSkill === exercise.targetSkill)) continue;
    chosen.push(exercise);
  }

  for (const exercise of pool) {
    if (chosen.length >= 3) break;
    if (!chosen.some((item) => item.id === exercise.id)) chosen.push(exercise);
  }

  return chosen.slice(0, 3);
}
