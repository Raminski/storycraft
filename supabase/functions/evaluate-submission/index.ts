import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { z } from "https://esm.sh/zod@3";

const requestSchema = z.object({
  exerciseId: z.string().uuid(),
  response: z.string().min(1).max(12000),
  idempotencyKey: z.string().uuid(),
  revisionOf: z.string().uuid().nullable().optional(),
});

const feedbackSchema = z.object({
  summary: z.string(),
  strengths: z.array(z.object({ label: z.string(), evidence: z.string() })).min(1).max(3),
  priorityImprovement: z.object({ label: z.string(), explanation: z.string() }),
  revisionQuestion: z.string(),
  rubric: z.object({
    targetSkill: z.number().int().min(1).max(5),
    constraintAdherence: z.number().int().min(1).max(5),
    clarity: z.number().int().min(1).max(5),
  }),
});

Deno.serve(async (request) => {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const authorization = request.headers.get("Authorization");
  if (!authorization) return Response.json({ error: "Unauthenticated" }, { status: 401 });

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const openAiKey = Deno.env.get("OPENAI_API_KEY");
  const model = Deno.env.get("OPENAI_MODEL") ?? "gpt-5-mini";

  if (!supabaseUrl || !anonKey || !serviceKey || !openAiKey) {
    return Response.json({ error: "Server is not configured" }, { status: 500 });
  }

  const userClient = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: authorization } } });
  const admin = createClient(supabaseUrl, serviceKey);
  const { data: authData } = await userClient.auth.getUser();
  const user = authData.user;
  if (!user) return Response.json({ error: "Unauthenticated" }, { status: 401 });

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "Invalid request", details: parsed.error.flatten() }, { status: 400 });

  const existing = await admin.from("submissions").select("*").eq("user_id", user.id).eq("idempotency_key", parsed.data.idempotencyKey).maybeSingle();
  if (existing.data) return Response.json(existing.data);

  const { data: exercise, error: exerciseError } = await admin.from("exercises").select("*").eq("id", parsed.data.exerciseId).eq("active", true).single();
  if (exerciseError || !exercise) return Response.json({ error: "Exercise not found" }, { status: 404 });

  const prompt = `You are Storycraft, a constructive fiction-writing coach.\n\nTarget skill: ${exercise.target_skill}\nObjective: ${exercise.objective}\nPrompt: ${exercise.prompt}\nConstraints: ${JSON.stringify(exercise.constraints)}\nRubric: ${JSON.stringify(exercise.rubric)}\n\nLearner response:\n${parsed.data.response}\n\nGive specific evidence-based coaching. Do not rewrite the response. Ask one useful revision question.`;

  const aiResponse = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: { Authorization: `Bearer ${openAiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      input: prompt,
      text: {
        format: {
          type: "json_schema",
          name: "storycraft_feedback",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["summary", "strengths", "priorityImprovement", "revisionQuestion", "rubric"],
            properties: {
              summary: { type: "string" },
              strengths: { type: "array", minItems: 1, maxItems: 3, items: { type: "object", additionalProperties: false, required: ["label", "evidence"], properties: { label: { type: "string" }, evidence: { type: "string" } } } },
              priorityImprovement: { type: "object", additionalProperties: false, required: ["label", "explanation"], properties: { label: { type: "string" }, explanation: { type: "string" } } },
              revisionQuestion: { type: "string" },
              rubric: { type: "object", additionalProperties: false, required: ["targetSkill", "constraintAdherence", "clarity"], properties: { targetSkill: { type: "integer", minimum: 1, maximum: 5 }, constraintAdherence: { type: "integer", minimum: 1, maximum: 5 }, clarity: { type: "integer", minimum: 1, maximum: 5 } } }
            }
          }
        }
      }
    })
  });

  if (!aiResponse.ok) return Response.json({ error: "Evaluation failed" }, { status: 502 });
  const aiJson = await aiResponse.json();
  const rawText = aiJson.output_text;
  const feedback = feedbackSchema.parse(JSON.parse(rawText));

  const average = (feedback.rubric.targetSkill + feedback.rubric.constraintAdherence + feedback.rubric.clarity) / 3;
  const xp = 5 + Number(exercise.difficulty) * 2 + Math.round(average * 2) + (parsed.data.revisionOf ? 3 : 0);

  // Production hardening: replace the following sequential writes with one SQL RPC transaction.
  const { data: submission, error: insertError } = await admin.from("submissions").insert({
    user_id: user.id,
    exercise_id: exercise.id,
    idempotency_key: parsed.data.idempotencyKey,
    response: parsed.data.response,
    revision_of: parsed.data.revisionOf ?? null,
    feedback,
    target_skill_score: feedback.rubric.targetSkill,
    constraint_score: feedback.rubric.constraintAdherence,
    clarity_score: feedback.rubric.clarity,
    xp_awarded: xp,
  }).select().single();

  if (insertError) return Response.json({ error: "Could not save feedback" }, { status: 500 });
  return Response.json(submission);
});
