# Analytics Plan
Track events without story text: app_opened, onboarding_completed, skill_selected, exercise_started, draft_saved, submission_completed, feedback_viewed, revision_started, revision_completed, quest_completed, skill_level_up.

Properties: exercise_id, target_skill, difficulty, mode, word_count_bucket, latency_bucket, demo_or_cloud. Never send draft content to product analytics.

Key funnels: install→first exercise; start→valid submission; feedback→revision; day 1→day 7. Segment by chosen goal, skill and difficulty—not by sensitive inferred traits.
