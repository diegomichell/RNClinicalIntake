import type { Middleware } from '@reduxjs/toolkit';
import type { RootState } from '../index';
import {
  syncStarted,
  syncSucceeded,
  syncFailed,
} from '../slices/intake-sync-slice';
import { markClean } from '../slices/intake-form-slice';
import { saveIntakeForm } from '@/services/intake-api';

const DEBOUNCE_MS = 800;

export const autoSaveMiddleware: Middleware<object, RootState> =
  (storeApi) => {
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    let abortController: AbortController | null = null;

    return (next) => (action) => {
      const result = next(action);

      if (
        typeof action === 'object' &&
        action !== null &&
        'type' in action &&
        action.type === 'intakeForm/setFieldValue'
      ) {
        if (debounceTimer) clearTimeout(debounceTimer);
        if (abortController) abortController.abort();

        debounceTimer = setTimeout(async () => {
          const state = storeApi.getState();
          if (!state.intakeForm.isDirty) return;

          abortController = new AbortController();
          storeApi.dispatch(syncStarted());

          try {
            await saveIntakeForm(
              state.intakeForm.fields,
              abortController.signal
            );
            storeApi.dispatch(syncSucceeded({ timestamp: Date.now() }));
            storeApi.dispatch(markClean());
          } catch (err: unknown) {
            if (err instanceof Error && err.name === 'AbortError') {
              return;
            }
            const message =
              err instanceof Error ? err.message : 'Save failed';
            storeApi.dispatch(syncFailed({ error: message }));
          }
        }, DEBOUNCE_MS);
      }

      return result;
    };
  };
