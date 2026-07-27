export function clamp(value: number, minimum: number, maximum: number): number {
  return Math.min(maximum, Math.max(minimum, value));
}

export function calculateLevel(totalXp: number): number {
  const safeXp = Math.max(0, Math.floor(totalXp));
  return Math.floor(Math.sqrt(safeXp / 100)) + 1;
}

export function calculateExerciseXp(input: {
  difficulty: number;
  targetSkillScore: number;
  constraintScore: number;
  clarityScore: number;
  revised: boolean;
}): number {
  const difficulty = clamp(Math.round(input.difficulty), 1, 5);
  const average =
    (clamp(input.targetSkillScore, 1, 5) +
      clamp(input.constraintScore, 1, 5) +
      clamp(input.clarityScore, 1, 5)) /
    3;

  const base = 5 + difficulty * 2;
  const qualityBonus = Math.round(average * 2);
  const revisionBonus = input.revised ? 3 : 0;

  return base + qualityBonus + revisionBonus;
}

export function updateSkillSignal(previous: number, rubricScore: number): number {
  const previousSignal = clamp(previous, 0, 100);
  const latestSignal = ((clamp(rubricScore, 1, 5) - 1) / 4) * 100;
  return Math.round(previousSignal * 0.8 + latestSignal * 0.2);
}
