import { ThemedText } from "@/components/ui/themed-text";
import { useField } from "@/hooks/use-field";
import { useThemeColor } from "@/hooks/use-theme-color";
import { SYMPTOM_OPTIONS } from "@/lib/field-config";
import { useState } from "react";
import {
  FlatList,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { FormFieldWrapper } from "../../fields/form-field-wrapper";

export function SymptomSelector() {
  const { value, error, onChange } = useField("primarySymptom");
  const [isOpen, setIsOpen] = useState(false);

  const borderColor = useThemeColor("inputBorder");
  const inputBg = useThemeColor("inputBackground");
  const dropdownBg = useThemeColor("cardBackground");
  const placeholderColor = useThemeColor("inputPlaceholder");
  const tintColor = useThemeColor("tint");
  const iconColor = useThemeColor("icon");

  const selectedLabel =
    SYMPTOM_OPTIONS.find((o) => o.value === value)?.label ?? null;

  return (
    <FormFieldWrapper label="Primary Symptom" error={error} icon="healing">
      <Pressable
        onPress={() => setIsOpen(true)}
        style={[styles.trigger, { borderColor, backgroundColor: inputBg }]}
        accessibilityRole="combobox"
      >
        <ThemedText
          style={
            selectedLabel
              ? styles.triggerText
              : [styles.triggerText, { color: placeholderColor }]
          }
        >
          {selectedLabel ?? "Select a symptom..."}
        </ThemedText>
        <MaterialIcons name="keyboard-arrow-down" size={22} color={iconColor} />
      </Pressable>

      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setIsOpen(false)}>
          <View style={styles.modalPosition}>
            <View style={[styles.dropdown, { backgroundColor: dropdownBg }]}>
              <FlatList
                data={SYMPTOM_OPTIONS}
                keyExtractor={(item) => item.value}
                renderItem={({ item }) => {
                  const isSelected = item.value === value;
                  return (
                    <Pressable
                      onPress={() => {
                        onChange(item.value);
                        setIsOpen(false);
                      }}
                      style={({ pressed }) => [
                        styles.option,
                        isSelected && { backgroundColor: tintColor + "12" },
                        pressed && { opacity: 0.7 },
                      ]}
                      accessibilityRole="radio"
                      accessibilityState={{ selected: isSelected }}
                    >
                      <ThemedText
                        style={[
                          styles.optionText,
                          isSelected && { color: tintColor, fontWeight: "600" },
                        ]}
                      >
                        {item.label}
                      </ThemedText>
                      {isSelected && (
                        <MaterialIcons name="check" size={18} color={tintColor} />
                      )}
                    </Pressable>
                  );
                }}
              />
            </View>
          </View>
        </Pressable>
      </Modal>
    </FormFieldWrapper>
  );
}

const styles = StyleSheet.create({
  trigger: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: Platform.select({ ios: 14, android: 12, default: 12 }),
  },
  triggerText: {
    fontSize: 16,
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalPosition: {
    width: "85%",
    maxWidth: 400,
  },
  dropdown: {
    borderRadius: 14,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
      default: {},
    }),
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 18,
  },
  optionText: {
    fontSize: 16,
  },
});
