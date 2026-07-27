import { useLocalSearchParams, router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { getExercise } from '@/features/catalogue/data';
import { createLocalFeedback } from '@/features/ai-coach/local-coach';
import { useProgressStore } from '@/features/progression/store';
import { theme } from '@/constants/theme';

export default function FeedbackScreen() {
  const params = useLocalSearchParams<{
    submissionId: string;
    exerciseId: string;
    response: string;
  }>();
  const [completing, setCompleting] = useState(false);

  const exerciseId = params.exerciseId;
  const response = params.response ?? '';
  const submissionId = params.submissionId;
  const exercise = exerciseId ? getExercise(exerciseId) : undefined;
  const award = useProgressStore((state) => state.award);

  if (!submissionId || !exerciseId || !exercise) {
    return (
      <Screen>
        <Text style={s.kicker}>COACHING</Text>
        <Text style={s.h1}>Feedback unavailable</Text>
        <Text style={s.body}>
          We could not load this coaching report. Your draft is still saved — return to the exercise
          and try submitting again.
        </Text>
        {exerciseId ? (
          <PrimaryButton
            label="Return to exercise"
            onPress={() => router.replace(`/exercise/${exerciseId}`)}
          />
        ) : (
          <PrimaryButton label="Back to Today" onPress={() => router.replace('/(tabs)')} />
        )}
      </Screen>
    );
  }

  if (!response.trim()) {
    return (
      <Screen>
        <Text style={s.kicker}>COACHING</Text>
        <Text style={s.h1}>No submission found</Text>
        <Text style={s.body}>
          Your response was empty or missing. Return to the exercise to write and submit again.
        </Text>
        <PrimaryButton
          label="Return to exercise"
          onPress={() => router.replace(`/exercise/${exercise.id}`)}
        />
      </Screen>
    );
  }

  const currentExercise = exercise;
  const feedback = createLocalFeedback(currentExercise, response);

  function complete() {
    if (completing) return;
    setCompleting(true);
    const awarded = award(
      currentExercise.id,
      currentExercise.targetSkill,
      feedback.rubric[0]?.score ?? 3,
      feedback.xp,
      `${submissionId}:complete`,
    );
    if (!awarded) setCompleting(false);
    else router.replace('/(tabs)/progress');
  }

  return (
    <Screen>
      <Text style={s.kicker}>COACHING REPORT</Text>
      <Text style={s.h1}>Revision, not judgement</Text>
      <Text style={s.summary}>{feedback.summary}</Text>

      <Card>
        <Text style={s.h2}>What worked</Text>
        {feedback.strengths.map((item) => (
          <View key={item.label}>
            <Text style={s.strong}>✓ {item.label}</Text>
            <Text style={s.body}>{item.evidence}</Text>
          </View>
        ))}
      </Card>

      <Card>
        <Text style={s.h2}>Priority improvement</Text>
        <Text style={s.strong}>{feedback.priorityImprovement.label}</Text>
        <Text style={s.body}>{feedback.priorityImprovement.explanation}</Text>
      </Card>

      <Card>
        <Text style={s.h2}>Coach’s question</Text>
        <Text style={s.question}>{feedback.revisionQuestion}</Text>
      </Card>

      <Card>
        <Text style={s.h2}>Skill signal</Text>
        {feedback.rubric.map((item) => (
          <View key={item.skill} style={s.row}>
            <Text style={s.strong}>{item.skill}</Text>
            <Text style={s.score}>{item.score}/5</Text>
          </View>
        ))}
        <Text style={s.body}>+{feedback.xp} XP on completion</Text>
      </Card>

      <PrimaryButton
        label="Revise this draft"
        disabled={completing}
        onPress={() =>
          router.push({
            pathname: '/revision/[submissionId]',
            params: {
              submissionId,
              exerciseId: currentExercise.id,
              response,
              question: feedback.revisionQuestion,
            },
          })
        }
      />
      <PrimaryButton
        variant="secondary"
        label="Complete without revision"
        loading={completing}
        onPress={complete}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  kicker: { fontSize: 11, fontWeight: '900', color: theme.colours.accent, letterSpacing: 1 },
  h1: { fontSize: 32, fontWeight: '900' },
  h2: { fontSize: 19, fontWeight: '800' },
  summary: { fontSize: 18, lineHeight: 27 },
  strong: { fontWeight: '800', fontSize: 15 },
  body: { fontSize: 15, lineHeight: 22, color: theme.colours.muted },
  question: { fontSize: 19, lineHeight: 28, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  score: { fontWeight: '900', color: theme.colours.accent },
});
