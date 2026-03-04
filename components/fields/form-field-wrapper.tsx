import { View, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ui/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

interface FormFieldWrapperProps {
  label: string;
  error?: string | null;
  icon?: keyof typeof MaterialIcons.glyphMap;
  children: React.ReactNode;
}

export function FormFieldWrapper({ label, error, icon, children }: FormFieldWrapperProps) {
  const errorColor = useThemeColor('error');
  const iconColor = useThemeColor('icon');

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        {icon && (
          <MaterialIcons name={icon} size={16} color={iconColor} style={styles.labelIcon} />
        )}
        <ThemedText type="defaultSemiBold" style={styles.label}>
          {label}
        </ThemedText>
      </View>
      {children}
      {error ? (
        <View style={styles.errorRow}>
          <MaterialIcons name="error-outline" size={13} color={errorColor} />
          <ThemedText style={[styles.errorText, { color: errorColor }]}>
            {error}
          </ThemedText>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 22,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  labelIcon: {
    marginRight: 6,
  },
  label: {
    fontSize: 14,
    letterSpacing: 0.1,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  errorText: {
    fontSize: 13,
  },
});
