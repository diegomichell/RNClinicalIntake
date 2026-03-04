import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type FieldValue = string | number | null;

interface IntakeFormState {
  fields: Record<string, FieldValue>;
  lastModified: number | null;
  isDirty: boolean;
}

const initialState: IntakeFormState = {
  fields: {
    primarySymptom: null,
    historyDetails: '',
    dosageFrequency: '',
  },
  lastModified: null,
  isDirty: false,
};

const intakeFormSlice = createSlice({
  name: 'intakeForm',
  initialState,
  reducers: {
    setFieldValue(
      state,
      action: PayloadAction<{ fieldName: string; value: FieldValue }>
    ) {
      state.fields[action.payload.fieldName] = action.payload.value;
      state.lastModified = Date.now();
      state.isDirty = true;
    },
    markClean(state) {
      state.isDirty = false;
    },
  },
});

export const { setFieldValue, markClean } = intakeFormSlice.actions;
export default intakeFormSlice.reducer;
