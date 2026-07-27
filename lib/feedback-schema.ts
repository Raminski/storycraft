import { z } from "zod";

export const coachingFeedbackSchema = z.object({
  summary: z.string().min(1).max(500),
  strengths: z
    .array(
      z.object({
        label: z.string().min(1).max(120),
        evidence: z.string().min(1).max(300),
      }),
    )
    .min(1)
    .max(3),
  priorityImprovement: z.object({
    label: z.string().min(1).max(120),
    explanation: z.string().min(1).max(500),
  }),
  revisionQuestion: z.string().min(1).max(300),
  rubric: z.object({
    targetSkill: z.number().int().min(1).max(5),
    constraintAdherence: z.number().int().min(1).max(5),
    clarity: z.number().int().min(1).max(5),
  }),
  xp: z.number().int().min(0).max(50),
});

export type CoachingFeedbackInput = z.infer<typeof coachingFeedbackSchema>;
