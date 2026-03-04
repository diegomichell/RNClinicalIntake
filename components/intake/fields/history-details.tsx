import { useField } from "@/hooks/use-field";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useEffect, useRef } from "react";
import { Platform, StyleSheet, TextInput } from "react-native";
import { FormFieldWrapper } from "../../fields/form-field-wrapper";

export function HistoryDetails() {
  const { value, error, onChange } = useField("historyDetails");
  const inputRef = useRef<TextInput>(null);

  const borderColor = useThemeColor("inputBorder");
  const inputBg = useThemeColor("inputBackground");
  const textColor = useThemeColor("inputText");
  const placeholderColor = useThemeColor("inputPlaceholder");

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <FormFieldWrapper label="History Details" error={error} icon="history">
      <TextInput
        ref={inputRef}
        value={typeof value === "string" ? value : ""}
        onChangeText={(text) => onChange(text)}
        placeholder="Describe your pain history, duration, and any treatments tried..."
        placeholderTextColor={placeholderColor}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        style={[
          styles.input,
          {
            borderColor,
            backgroundColor: inputBg,
            color: textColor,
          },
        ]}
      />
    </FormFieldWrapper>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingTop: Platform.select({ ios: 14, android: 12, default: 12 }),
    paddingBottom: 14,
    fontSize: 16,
    minHeight: 120,
  },
});
