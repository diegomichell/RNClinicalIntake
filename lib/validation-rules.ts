import type { FieldValue } from '@/store/slices/intake-form-slice';

export type ValidationRule = (value: FieldValue) => string | null;

export const validationRules: Record<string, ValidationRule> = {
  dosageFrequency: (value) => {
    if (value === null || value === '') return null;
    const num = typeof value === 'string' ? parseInt(value, 10) : value;
    if (typeof num !== 'number' || isNaN(num)) return 'Must be a number';
    if (!Number.isInteger(num)) return 'Must be a whole number';
    if (num < 1 || num > 4) return 'Must be 1\u20134 times daily';
    return null;
  },
  primarySymptom: (value) => {
    if (!value) return 'Please select a symptom';
    return null;
  },
};
