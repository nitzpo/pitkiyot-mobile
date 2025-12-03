import AsyncStorage from '@react-native-async-storage/async-storage';
import { GameState } from '../hooks/useGameState';

const GAME_STATE_KEY = '@pitkiyot:gameState';

export const saveGameState = async (gameState: GameState): Promise<void> => {
  try {
    await AsyncStorage.setItem(GAME_STATE_KEY, JSON.stringify(gameState));
  } catch (error) {
    console.error('Failed to save game state:', error);
  }
};

export const loadGameState = async (): Promise<GameState | null> => {
  try {
    const value = await AsyncStorage.getItem(GAME_STATE_KEY);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error('Failed to load game state:', error);
    return null;
  }
};

export const clearGameState = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(GAME_STATE_KEY);
  } catch (error) {
    console.error('Failed to clear game state:', error);
  }
};
