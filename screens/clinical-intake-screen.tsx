import { StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

import { DosageFrequencyInput } from "@/components/intake/fields/dosage-frequency-input";
import { HistoryDetails } from "@/components/intake/fields/history-details";
import { SymptomSelector } from "@/components/intake/fields/symptom-selector";
import { IntakeForm } from "@/components/intake/intake-form";
import { IntakeHeader } from "@/components/intake/intake-header";
import { SyncToast } from "@/components/ui/toast";
import { usePrimarySymptom } from "@/hooks/use-intake-selectors";

export function ClinicalIntakeScreen() {
  const primarySymptom = usePrimarySymptom();

  return (
    <View style={styles.root}>
      <SyncToast />
      <IntakeForm>
        <IntakeHeader />
        <SymptomSelector />
        {primarySymptom === "chronic_pain" && (
          <Animated.View
            entering={FadeIn.duration(300)}
            exiting={FadeOut.duration(200)}
          >
            <HistoryDetails />
          </Animated.View>
        )}
        <DosageFrequencyInput />
      </IntakeForm>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
