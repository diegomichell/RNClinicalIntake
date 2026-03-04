import { View, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ui/themed-text';
import { useThemeColor } from '@/hooks/use-theme-color';

export function IntakeHeader() {
  const tintColor = useThemeColor('tint');

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <View style={[styles.iconCircle, { backgroundColor: tintColor + '14' }]}>
          <MaterialIcons name="medical-services" size={22} color={tintColor} />
        </View>
        <ThemedText type="title" style={styles.title}>
          Clinical Intake
        </ThemedText>
      </View>
      <ThemedText style={styles.subtitle}>
        Please complete this form to help us understand your needs.
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
  },
  subtitle: {
    fontSize: 15,
    opacity: 0.55,
    marginLeft: 52,
  },
});
