import { useSelector } from 'react-redux';
import type { RootState } from '@/store';
import type { FieldValue } from '@/store/slices/intake-form-slice';
import type { SyncStatus } from '@/store/slices/intake-sync-slice';

export function usePrimarySymptom(): FieldValue {
  return useSelector((state: RootState) => state.intakeForm.fields.primarySymptom);
}

export function useFieldValue(fieldName: string): FieldValue {
  return useSelector((state: RootState) => state.intakeForm.fields[fieldName]);
}

export function useFieldError(fieldName: string): string | null {
  return useSelector(
    (state: RootState) => state.intakeValidation.errors[fieldName] ?? null,
  );
}

export function useSyncStatus(): SyncStatus {
  return useSelector((state: RootState) => state.intakeSync.status);
}
