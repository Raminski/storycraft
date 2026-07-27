import { useLocalSearchParams, router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { getExercisesForSkill, skillPaths } from '@/features/catalogue/data';
import { SKILLS } from '@/types/domain';
import { theme } from '@/constants/theme';

export default function SkillScreen() {
  const { skill } = useLocalSearchParams<{ skill: string }>();
  const isKnownSkill = skill && (SKILLS as readonly string[]).includes(skill);
  const path = isKnownSkill ? skillPaths.find((item) => item.skill === skill) : undefined;
  const list = isKnownSkill && skill ? getExercisesForSkill(skill) : [];

  if (!skill || !isKnownSkill || !path) {
    return (
      <Screen>
        <Text style={s.kicker}>SKILL PATH</Text>
        <Text style={s.h1}>Skill not found</Text>
        <Text style={s.body}>
          This skill path does not exist. Browse the Academy to choose a writing muscle to train.
        </Text>
        <PrimaryButton label="Back to Academy" onPress={() => router.replace('/(tabs)/academy')} />
      </Screen>
    );
  }

  if (list.length === 0) {
    return (
      <Screen>
        <Text style={s.kicker}>SKILL PATH</Text>
        <Text style={s.h1}>{path.title}</Text>
        <Text style={s.body}>
          No exercises are available for this skill yet. Check back after more content is added.
        </Text>
        <PrimaryButton label="Back to Academy" onPress={() => router.replace('/(tabs)/academy')} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Text style={s.kicker}>SKILL PATH</Text>
      <Text style={s.h1}>{path.title}</Text>
      <Text style={s.body}>{path.description}</Text>
      {list.map((exercise, index) => (
        <Card key={exercise.id}>
          <Text style={s.kicker}>
            LESSON {index + 1} · LEVEL {exercise.difficulty}
          </Text>
          <Text style={s.h2}>{exercise.title}</Text>
          <Text style={s.body}>{exercise.objective}</Text>
          <Text style={s.meta}>
            {exercise.estimatedMinutes} min · {exercise.minimumWords}–{exercise.maximumWords} words ·{' '}
            {exercise.xpBase} XP
          </Text>
          <PrimaryButton
            label={exercise.mode === 'boss' ? 'Start boss challenge' : 'Start exercise'}
            onPress={() => router.push(`/exercise/${exercise.id}`)}
          />
        </Card>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  kicker: { fontSize: 11, fontWeight: '900', letterSpacing: 1, color: theme.colours.accent },
  h1: { fontSize: 34, fontWeight: '900' },
  h2: { fontSize: 20, fontWeight: '800' },
  body: { fontSize: 16, lineHeight: 24, color: theme.colours.muted },
  meta: { fontSize: 13, color: theme.colours.muted },
});
