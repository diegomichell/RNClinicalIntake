import type { FieldValue } from '@/store/slices/intake-form-slice';

const SIMULATED_DELAY_MS = 1000;
const FAILURE_RATE = 0.2;

export async function saveIntakeForm(
  fields: Record<string, FieldValue>,
  signal?: AbortSignal
): Promise<{ success: boolean }> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => {
      if (Math.random() < FAILURE_RATE) {
        reject(new Error('Network error: save failed'));
      } else {
        resolve({ success: true });
      }
    }, SIMULATED_DELAY_MS);

    signal?.addEventListener('abort', () => {
      clearTimeout(timeout);
      const abortError = new Error('The operation was aborted.');
      abortError.name = 'AbortError';
      reject(abortError);
    });
  });
}
