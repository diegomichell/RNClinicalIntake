import { useEffect, useRef } from 'react';
import { StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import { MaterialIcons } from '@expo/vector-icons';
import { useThemeColor } from '@/hooks/use-theme-color';
import { useSyncStatus } from '@/hooks/use-intake-selectors';
import { retrySync } from '@/store/slices/intake-sync-slice';
import type { AppDispatch } from '@/store';

export function SyncToast() {
  const dispatch = useDispatch<AppDispatch>();
  const status = useSyncStatus();
  const insets = useSafeAreaInsets();

  const toastBg = useThemeColor('toastBackground');
  const toastText = useThemeColor('toastText');
  const successColor = useThemeColor('success');
  const errorColor = useThemeColor('error');

  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);

    if (status === 'idle') {
      translateY.value = withTiming(-100, { duration: 250 });
      opacity.value = withTiming(0, { duration: 250 });
      return;
    }

    // Show toast
    translateY.value = withSpring(0, { damping: 18, stiffness: 200 });
    opacity.value = withTiming(1, { duration: 200 });

    if (status === 'saved') {
      hideTimerRef.current = setTimeout(() => {
        translateY.value = withTiming(-100, { duration: 300 });
        opacity.value = withTiming(0, { duration: 300 });
      }, 2000);
    }

    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [status, translateY, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const getToastContent = () => {
    switch (status) {
      case 'syncing':
        return {
          icon: 'cloud-upload' as const,
          iconColor: toastText,
          text: 'Saving...',
        };
      case 'saved':
        return {
          icon: 'check-circle' as const,
          iconColor: successColor,
          text: 'Saved',
        };
      case 'error':
        return {
          icon: 'error-outline' as const,
          iconColor: errorColor,
          text: 'Failed to save form, try again',
        };
      default:
        return null;
    }
  };

  const content = getToastContent();
  if (!content) return null;

  const isError = status === 'error';

  return (
    <Animated.View
      style={[
        styles.container,
        { top: insets.top + 8 },
        animatedStyle,
      ]}
      pointerEvents={status === 'idle' ? 'none' : 'auto'}
    >
      <Pressable
        onPress={isError ? () => dispatch(retrySync()) : undefined}
        style={({ pressed }) => [
          styles.toast,
          { backgroundColor: toastBg },
          isError && styles.toastError,
          isError && { borderColor: errorColor },
          pressed && isError && { opacity: 0.85 },
        ]}
      >
        <MaterialIcons name={content.icon} size={18} color={content.iconColor} />
        <Animated.Text style={[styles.text, { color: toastText }]}>
          {content.text}
        </Animated.Text>
        {isError && (
          <MaterialIcons name="refresh" size={16} color={errorColor} style={styles.retryIcon} />
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1000,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  toastError: {
    borderWidth: 1,
  },
  text: {
    fontSize: 14,
    fontWeight: '500',
  },
  retryIcon: {
    marginLeft: 4,
  },
});
