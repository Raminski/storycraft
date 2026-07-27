import type { Difficulty, Skill, SkillProgress } from '@/types/domain';
export const levelFromXp=(xp:number)=>Math.max(1,Math.floor(Math.sqrt(xp/40))+1);
export const xpForSubmission=(base:number,difficulty:Difficulty,score:number,isRevision=false)=>base+difficulty*2+Math.round(score*2)+(isRevision?5:0);
export function updateSkillProgress(current:SkillProgress, score:number, xp:number):SkillProgress { const alpha=current.attempts<3?.45:.25; const signal=Math.round(current.signal*(1-alpha)+(score/5*100)*alpha); const total=current.xp+xp; return {...current,signal,xp:total,level:levelFromXp(total),mastery:Math.min(100,Math.round(signal*.7+Math.min(current.attempts+1,10)*3)),attempts:current.attempts+1}; }
export const createDefaultProgress=(skill:Skill):SkillProgress=>({skill,signal:50,xp:0,level:1,mastery:0,attempts:0});
