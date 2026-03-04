import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import { saveIntakeForm } from '@/services/intake-api';
import { markClean } from './intake-form-slice';
import type { RootState } from '../index';

export type SyncStatus = 'idle' | 'syncing' | 'saved' | 'error';

interface IntakeSyncState {
  status: SyncStatus;
  lastSavedAt: number | null;
  errorMessage: string | null;
  retryCount: number;
}

const initialState: IntakeSyncState = {
  status: 'idle',
  lastSavedAt: null,
  errorMessage: null,
  retryCount: 0,
};

export const retrySync = createAsyncThunk<void, void, { state: RootState }>(
  'intakeSync/retry',
  async (_, { getState, dispatch }) => {
    dispatch(syncStarted());
    try {
      const state = getState();
      await saveIntakeForm(state.intakeForm.fields);
      dispatch(syncSucceeded({ timestamp: Date.now() }));
      dispatch(markClean());
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Save failed';
      dispatch(syncFailed({ error: message }));
    }
  }
);

const intakeSyncSlice = createSlice({
  name: 'intakeSync',
  initialState,
  reducers: {
    syncStarted(state) {
      state.status = 'syncing';
      state.errorMessage = null;
    },
    syncSucceeded(state, action: PayloadAction<{ timestamp: number }>) {
      state.status = 'saved';
      state.lastSavedAt = action.payload.timestamp;
      state.errorMessage = null;
      state.retryCount = 0;
    },
    syncFailed(state, action: PayloadAction<{ error: string }>) {
      state.status = 'error';
      state.errorMessage = action.payload.error;
      state.retryCount += 1;
    },
    syncReset(state) {
      state.status = 'idle';
      state.errorMessage = null;
    },
  },
});

export const { syncStarted, syncSucceeded, syncFailed, syncReset } =
  intakeSyncSlice.actions;
export default intakeSyncSlice.reducer;
