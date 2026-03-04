import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import intakeFormReducer from './slices/intake-form-slice';
import intakeSyncReducer from './slices/intake-sync-slice';
import intakeValidationReducer from './slices/intake-validation-slice';
import { autoSaveMiddleware } from './middleware/auto-save';

const webStorage = {
  getItem: (key: string) =>
    Promise.resolve(typeof window !== 'undefined' ? window.localStorage.getItem(key) : null),
  setItem: (key: string, value: string) => {
    if (typeof window !== 'undefined') window.localStorage.setItem(key, value);
    return Promise.resolve();
  },
  removeItem: (key: string) => {
    if (typeof window !== 'undefined') window.localStorage.removeItem(key);
    return Promise.resolve();
  },
};

const persistConfig = {
  key: 'intake',
  storage: Platform.OS === 'web' ? webStorage : AsyncStorage,
  whitelist: ['intakeForm'],
};

const rootReducer = combineReducers({
  intakeForm: intakeFormReducer,
  intakeSync: intakeSyncReducer,
  intakeValidation: intakeValidationReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(autoSaveMiddleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
