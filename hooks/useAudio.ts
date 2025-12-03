import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

// Simplified audio hook for React Native
// TODO: Add actual audio files and use expo-av for sound effects
export const useAudio = () => {
  const isSoundEnabled = useCallback(async () => {
    try {
      const saved = await AsyncStorage.getItem('soundEnabled');
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  }, []);

  const isTickerEnabled = useCallback(async () => {
    try {
      const saved = await AsyncStorage.getItem('tickerEnabled');
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  }, []);

  const playSuccess = useCallback(async () => {
    const enabled = await isSoundEnabled();
    if (!enabled) return;

    // Use haptic feedback as fallback
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }

    // TODO: Load and play success sound using expo-av
    // const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/success.mp3'));
    // await sound.playAsync();
  }, [isSoundEnabled]);

  const playSkip = useCallback(async () => {
    const enabled = await isSoundEnabled();
    if (!enabled) return;

    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }

    // TODO: Load and play skip sound using expo-av
  }, [isSoundEnabled]);

  const playBuzzer = useCallback(async () => {
    const enabled = await isSoundEnabled();
    if (!enabled) return;

    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }

    // TODO: Load and play buzzer sound using expo-av
  }, [isSoundEnabled]);

  const playTick = useCallback(async () => {
    const [soundEnabled, tickerEnabled] = await Promise.all([
      isSoundEnabled(),
      isTickerEnabled()
    ]);

    if (!soundEnabled || !tickerEnabled) return;

    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }

    // TODO: Load and play tick sound using expo-av
  }, [isSoundEnabled, isTickerEnabled]);

  const playUrgentTick = useCallback(async () => {
    const [soundEnabled, tickerEnabled] = await Promise.all([
      isSoundEnabled(),
      isTickerEnabled()
    ]);

    if (!soundEnabled || !tickerEnabled) return;

    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }

    // TODO: Load and play urgent tick sound using expo-av
  }, [isSoundEnabled, isTickerEnabled]);

  const playWin = useCallback(async () => {
    const enabled = await isSoundEnabled();
    if (!enabled) return;

    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }

    // TODO: Load and play win sound using expo-av
  }, [isSoundEnabled]);

  const playButtonClick = useCallback(async () => {
    const enabled = await isSoundEnabled();
    if (!enabled) return;

    try {
      await Haptics.selectionAsync();
    } catch (error) {
      console.warn('Haptic feedback failed:', error);
    }

    // TODO: Load and play button click sound using expo-av
  }, [isSoundEnabled]);

  return {
    playSuccess,
    playSkip,
    playBuzzer,
    playTick,
    playUrgentTick,
    playWin,
    playButtonClick
  };
};
