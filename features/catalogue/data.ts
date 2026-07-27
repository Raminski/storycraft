import exercisesJson from '@/seed/exercises.json';
import pathsJson from '@/seed/skill-paths.json';
import type { Exercise, SkillPath } from '@/types/domain';
export const exercises = exercisesJson as Exercise[];
export const skillPaths = pathsJson as SkillPath[];
export const getExercise = (id:string) => exercises.find(x=>x.id===id);
export const getExercisesForSkill = (skill:string) => exercises.filter(x=>x.targetSkill===skill);
