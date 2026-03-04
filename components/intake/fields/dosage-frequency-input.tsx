import { useField } from "@/hooks/use-field";
import { useThemeColor } from "@/hooks/use-theme-color";
import { Platform, StyleSheet, TextInput } from "react-native";
import { FormFieldWrapper } from "../../fields/form-field-wrapper";

export function DosageFrequencyInput() {
  const { value, error, onChange } = useField("dosageFrequency");

  const borderColor = useThemeColor("inputBorder");
  const errorColor = useThemeColor("error");
  const inputBg = useThemeColor("inputBackground");
  const textColor = useThemeColor("inputText");
  const placeholderColor = useThemeColor("inputPlaceholder");

  const hasError = !!error;

  return (
    <FormFieldWrapper label="Dosage Frequency (times per day)" error={error} icon="medication">
      <TextInput
        value={
          typeof value === "string" ? value : value != null ? String(value) : ""
        }
        onChangeText={(text) => {
          const filtered = text.replace(/[^0-9]/g, "");
          onChange(filtered);
        }}
        placeholder="Frequency"
        placeholderTextColor={placeholderColor}
        keyboardType="number-pad"
        maxLength={1}
        style={[
          styles.input,
          {
            borderColor: hasError ? errorColor : borderColor,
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
    paddingVertical: Platform.select({ ios: 14, android: 12, default: 12 }),
    fontSize: 16,
  },
});
