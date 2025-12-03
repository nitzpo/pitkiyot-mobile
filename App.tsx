import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { I18nManager } from 'react-native';
import { GameStateProvider, useGameState } from './hooks/useGameState';

// Import all screens
import HomeScreen from './screens/HomeScreen';
import SetupScreen from './screens/SetupScreen';
import TeamSelectionScreen from './screens/TeamSelectionScreen';
import ReadyScreen from './screens/ReadyScreen';
import GameplayScreen from './screens/GameplayScreen';
import TurnEndScreen from './screens/TurnEndScreen';
import StageEndScreen from './screens/StageEndScreen';
import GameEndScreen from './screens/GameEndScreen';
import RulesScreen from './screens/RulesScreen';
import SettingsScreen from './screens/SettingsScreen';

// Force RTL layout
if (!I18nManager.isRTL) {
  I18nManager.forceRTL(true);
  I18nManager.allowRTL(true);
}

// Main game router that renders the correct screen based on gamePhase
function GameRouter() {
  const { gameState } = useGameState();

  const renderScreen = () => {
    switch (gameState.gamePhase) {
      case 'setup':
        return <SetupScreen />;
      case 'teamSelection':
        return <TeamSelectionScreen />;
      case 'ready':
        return <ReadyScreen />;
      case 'playing':
        return <GameplayScreen />;
      case 'turnEnd':
        return <TurnEndScreen />;
      case 'stageEnd':
        return <StageEndScreen />;
      case 'gameEnd':
        return <GameEndScreen />;
      case 'rules':
        return <RulesScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <>
      {renderScreen()}
      <StatusBar style="auto" />
    </>
  );
}

export default function App() {
  return (
    <GameStateProvider>
      <GameRouter />
    </GameStateProvider>
  );
}
