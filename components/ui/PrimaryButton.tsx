import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';
import { theme } from '@/constants/theme';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
};

export function PrimaryButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.base,
        variant === 'secondary' && s.secondary,
        isDisabled && s.disabled,
        pressed && !isDisabled && s.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'secondary' ? theme.colours.accent : 'white'}
        />
      ) : (
        <Text style={[s.text, variant === 'secondary' && s.secondaryText]}>{label}</Text>
      )}
    </Pressable>
  );
}

const s = StyleSheet.create({
  base: {
    backgroundColor: theme.colours.accent,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    minHeight: 52,
    justifyContent: 'center',
  },
  secondary: { backgroundColor: theme.colours.accentSoft },
  text: { color: 'white', fontWeight: '800', fontSize: 16 },
  secondaryText: { color: theme.colours.accent },
  disabled: { opacity: 0.4 },
  pressed: { transform: [{ scale: 0.99 }] },
});
