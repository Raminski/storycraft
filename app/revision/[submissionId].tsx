import { useLocalSearchParams, router } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { getExercise } from '@/features/catalogue/data';
import { useProgressStore } from '@/features/progression/store';
import { theme } from '@/constants/theme';

export default function RevisionScreen() {
  const params = useLocalSearchParams<{
    submissionId: string;
    exerciseId: string;
    response: string;
    question: string;
  }>();
  const [text, setText] = useState(params.response ?? '');
  const [completing, setCompleting] = useState(false);

  const exercise = params.exerciseId ? getExercise(params.exerciseId) : undefined;
  const wc = useMemo(() => text.trim().split(/\s+/).filter(Boolean).length, [text]);
  const award = useProgressStore((state) => state.award);

  if (!params.exerciseId || !exercise) {
    return (
      <Screen>
        <Text style={s.kicker}>REVISION</Text>
        <Text style={s.h1}>Exercise unavailable</Text>
        <Text style={s.body}>
          We could not find this exercise. Return to Today and start a new session.
        </Text>
        <PrimaryButton label="Back to Today" onPress={() => router.replace('/(tabs)')} />
      </Screen>
    );
  }

  if (!params.question) {
    return (
      <Screen>
        <Text style={s.kicker}>REVISION</Text>
        <Text style={s.h1}>Revision unavailable</Text>
        <Text style={s.body}>
          The coaching question is missing. Return to the exercise and submit again.
        </Text>
        <PrimaryButton
          label="Return to exercise"
          onPress={() => router.replace(`/exercise/${exercise.id}`)}
        />
      </Screen>
    );
  }

  const currentExercise = exercise;
  const valid = wc >= currentExercise.minimumWords && wc <= currentExercise.maximumWords;

  function finishRevision() {
    if (!valid || completing) return;
    setCompleting(true);
    const submissionId = params.submissionId ?? `local-${currentExercise.id}`;
    const awarded = award(
      currentExercise.id,
      currentExercise.targetSkill,
      4,
      currentExercise.xpBase + 5,
      `${submissionId}:revision`,
    );
    if (!awarded) setCompleting(false);
    else router.replace('/(tabs)/progress');
  }

  return (
    <Screen>
      <Text style={s.kicker}>REVISION ROUND</Text>
      <Text style={s.h1}>{currentExercise.title}</Text>
      <Card>
        <Text style={s.h2}>Revision question</Text>
        <Text style={s.question}>{params.question}</Text>
      </Card>
      <TextInput
        multiline
        textAlignVertical="top"
        value={text}
        onChangeText={setText}
        style={s.editor}
        editable={!completing}
      />
      <Text style={s.meta}>{wc} words · Revision earns +5 XP</Text>
      <PrimaryButton
        disabled={!valid}
        loading={completing}
        label="Finish revision"
        onPress={finishRevision}
      />
    </Screen>
  );
}

const s = StyleSheet.create({
  kicker: { fontSize: 11, fontWeight: '900', color: theme.colours.accent },
  h1: { fontSize: 30, fontWeight: '900' },
  h2: { fontSize: 18, fontWeight: '800' },
  question: { fontSize: 18, lineHeight: 27 },
  editor: {
    minHeight: 360,
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: theme.colours.line,
    borderRadius: 18,
    padding: 16,
    fontSize: 17,
    lineHeight: 26,
  },
  meta: { color: theme.colours.muted },
  body: { fontSize: 15, lineHeight: 22, color: theme.colours.muted },
});
