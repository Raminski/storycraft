import { useLocalSearchParams, router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { getExercise } from '@/features/catalogue/data';
import { loadDraft, saveDraft } from '@/lib/draft-storage';
import { theme } from '@/constants/theme';

export default function ExerciseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const exercise = id ? getExercise(id) : undefined;
  const [content, setContent] = useState('');
  const [draftLoading, setDraftLoading] = useState(() => Boolean(id));
  const [draftError, setDraftError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const wc = useMemo(() => content.trim().split(/\s+/).filter(Boolean).length, [content]);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;

    loadDraft(id)
      .then((draft) => {
        if (cancelled) return;
        if (draft) setContent(draft.content);
        setDraftError(null);
      })
      .catch(() => {
        if (!cancelled) setDraftError('Could not load your saved draft. You can still write below.');
      })
      .finally(() => {
        if (!cancelled) setDraftLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!id || draftLoading) return;

    const timer = setTimeout(() => {
      saveDraft({ exerciseId: id, content, updatedAt: new Date().toISOString() })
        .then(() => setSaved(true))
        .catch(() => setSaved(false));
    }, 600);

    return () => clearTimeout(timer);
  }, [content, id, draftLoading]);

  function handleContentChange(text: string) {
    setContent(text);
    setSaved(false);
  }

  if (!id || !exercise) {
    return (
      <Screen>
        <Text style={s.kicker}>EXERCISE</Text>
        <Text style={s.h1}>Exercise not found</Text>
        <Text style={s.body}>
          This exercise may have been removed or the link is invalid. Return to the Academy to choose
          another lesson.
        </Text>
        <PrimaryButton label="Back to Academy" onPress={() => router.replace('/(tabs)/academy')} />
      </Screen>
    );
  }

  const valid = wc >= exercise.minimumWords && wc <= exercise.maximumWords;

  function submit() {
    if (!valid || submitting || !id) return;
    setSubmitting(true);
    router.push({
      pathname: '/feedback/[submissionId]',
      params: {
        submissionId: `local-${Date.now()}`,
        exerciseId: id,
        response: content,
      },
    });
  }

  return (
    <KeyboardAvoidingView
      style={s.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Screen>
        <Text style={s.kicker}>
          {exercise.targetSkill.toUpperCase()} · LEVEL {exercise.difficulty}
        </Text>
        <Text style={s.h1}>{exercise.title}</Text>
        <Text style={s.prompt}>{exercise.prompt}</Text>
        <Card>
          <Text style={s.h2}>Constraints</Text>
          {exercise.constraints.map((constraint) => (
            <Text key={constraint} style={s.body}>
              • {constraint}
            </Text>
          ))}
        </Card>

        {draftLoading ? (
          <View style={s.loadingRow} accessibilityLabel="Loading saved draft">
            <ActivityIndicator color={theme.colours.accent} />
            <Text style={s.meta}>Loading draft…</Text>
          </View>
        ) : (
          <>
            {draftError ? <Text style={s.error}>{draftError}</Text> : null}
            <TextInput
              value={content}
              onChangeText={handleContentChange}
              multiline
              textAlignVertical="top"
              placeholder="Begin writing…"
              style={s.editor}
              editable={!submitting}
            />
          </>
        )}

        <View style={s.row}>
          <Text style={[s.meta, !valid && wc > 0 && s.warn]}>
            {wc}/{exercise.maximumWords} words
          </Text>
          <Text style={s.meta}>
            {draftLoading ? 'Loading…' : saved ? 'Draft saved' : 'Saving…'}
          </Text>
        </View>

        <PrimaryButton
          disabled={!valid || draftLoading}
          loading={submitting}
          label="Submit for coaching"
          onPress={submit}
        />
      </Screen>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  flex: { flex: 1 },
  kicker: { fontSize: 11, fontWeight: '900', letterSpacing: 1, color: theme.colours.accent },
  h1: { fontSize: 32, fontWeight: '900' },
  h2: { fontSize: 18, fontWeight: '800' },
  prompt: { fontSize: 19, lineHeight: 29 },
  body: { fontSize: 15, lineHeight: 22, color: theme.colours.muted },
  editor: {
    minHeight: 300,
    backgroundColor: 'white',
    borderColor: theme.colours.line,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    fontSize: 17,
    lineHeight: 26,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  meta: { fontSize: 13, color: theme.colours.muted },
  warn: { color: theme.colours.warning },
  error: { fontSize: 14, color: theme.colours.danger, lineHeight: 20 },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 24 },
});
