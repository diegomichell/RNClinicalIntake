import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface IntakeValidationState {
  errors: Record<string, string | null>;
}

const initialState: IntakeValidationState = {
  errors: {},
};

const intakeValidationSlice = createSlice({
  name: 'intakeValidation',
  initialState,
  reducers: {
    setFieldError(
      state,
      action: PayloadAction<{ fieldName: string; error: string | null }>
    ) {
      state.errors[action.payload.fieldName] = action.payload.error;
    },
  },
});

export const { setFieldError } = intakeValidationSlice.actions;
export default intakeValidationSlice.reducer;
