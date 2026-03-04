import { useDispatch } from 'react-redux';
import { setFieldValue, type FieldValue } from '@/store/slices/intake-form-slice';
import { useDebouncedValidation } from './use-debounced-validation';
import { useFieldValue, useFieldError } from './use-intake-selectors';

export function useField(fieldName: string) {
  const dispatch = useDispatch();
  const value = useFieldValue(fieldName);
  const error = useFieldError(fieldName);

  useDebouncedValidation(fieldName);

  const onChange = (newValue: FieldValue) => {
    dispatch(setFieldValue({ fieldName, value: newValue }));
  };

  return { value, error, onChange };
}
