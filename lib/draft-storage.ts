import AsyncStorage from "@react-native-async-storage/async-storage";

const PREFIX = "storycraft:draft:";

export type LocalDraft = {
  exerciseId: string;
  content: string;
  updatedAt: string;
};

export async function saveDraft(draft: LocalDraft): Promise<void> {
  await AsyncStorage.setItem(`${PREFIX}${draft.exerciseId}`, JSON.stringify(draft));
}

export async function loadDraft(exerciseId: string): Promise<LocalDraft | null> {
  const raw = await AsyncStorage.getItem(`${PREFIX}${exerciseId}`);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as LocalDraft;
  } catch {
    await AsyncStorage.removeItem(`${PREFIX}${exerciseId}`);
    return null;
  }
}

export async function deleteDraft(exerciseId: string): Promise<void> {
  await AsyncStorage.removeItem(`${PREFIX}${exerciseId}`);
}
