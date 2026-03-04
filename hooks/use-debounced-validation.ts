import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { setFieldError } from '@/store/slices/intake-validation-slice';
import { validationRules } from '@/lib/validation-rules';
import { useFieldValue } from './use-intake-selectors';

export function useDebouncedValidation(fieldName: string, debounceMs = 500) {
  const dispatch = useDispatch();
  const value = useFieldValue(fieldName);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const touchedRef = useRef(false);

  useEffect(() => {
    if (!touchedRef.current) {
      touchedRef.current = true;
      return;
    }

    const rule = validationRules[fieldName];
    if (!rule) return;

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      dispatch(setFieldError({ fieldName, error: rule(value) }));
    }, debounceMs);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [value, fieldName, debounceMs, dispatch]);
}
