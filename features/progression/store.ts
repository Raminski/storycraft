import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SKILLS, type Skill, type SkillProgress } from '@/types/domain';
import { createDefaultProgress, updateSkillProgress } from './engine';

type ProgressState = {
  xp: number;
  /** Demo-only: not incremented by calendar day yet. Server-owned in production (Epic 5). */
  streak: number;
  completedIds: string[];
  awardedKeys: string[];
  progress: SkillProgress[];
  award: (
    exerciseId: string,
    skill: Skill,
    score: number,
    xp: number,
    idempotencyKey?: string,
  ) => boolean;
  reset: () => void;
};

const initialState = () => ({
  xp: 0,
  streak: 0,
  completedIds: [] as string[],
  awardedKeys: [] as string[],
  progress: SKILLS.map(createDefaultProgress),
});

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      ...initialState(),
      award: (exerciseId, skill, score, xp, idempotencyKey) => {
        let awarded = false;

        set((state) => {
          if (idempotencyKey && state.awardedKeys.includes(idempotencyKey)) {
            return state;
          }

          awarded = true;
          return {
            xp: state.xp + xp,
            streak: Math.max(1, state.streak),
            completedIds: [exerciseId, ...state.completedIds.filter((id) => id !== exerciseId)].slice(
              0,
              50,
            ),
            awardedKeys: idempotencyKey
              ? [idempotencyKey, ...state.awardedKeys].slice(0, 100)
              : state.awardedKeys,
            progress: state.progress.map((item) =>
              item.skill === skill ? updateSkillProgress(item, score, xp) : item,
            ),
          };
        });

        return awarded;
      },
      reset: () => set(initialState()),
    }),
    {
      name: 'storycraft-progress-v2',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        xp: state.xp,
        streak: state.streak,
        completedIds: state.completedIds,
        awardedKeys: state.awardedKeys,
        progress: state.progress,
      }),
    },
  ),
);
