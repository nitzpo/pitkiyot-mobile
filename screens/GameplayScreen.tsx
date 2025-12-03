import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const GameplayScreen: React.FC = () => {
  const { gameState, correctGuess, skipNote, pauseGame, resumeGame, updateGameState, decrementTimer } = useGameState();
  const { playSuccess, playSkip, playTick, playUrgentTick, playBuzzer } = useAudio();

  const currentTeam = gameState.teams[gameState.currentTeamIndex];
  const currentNote = gameState.notes[gameState.currentNoteIndex];
  const stageNames = ['', 'דיבור חופשי', 'מילה אחת', 'פנטומימה'];

  // Timer effect
  useEffect(() => {
    if (gameState.isPlaying && !gameState.isPaused) {
      const interval = setInterval(() => {
        decrementTimer();

        // Play tick sounds
        if (gameState.turnTimeLeft <= 10 && gameState.turnTimeLeft > 0) {
          playUrgentTick();
        } else if (gameState.turnTimeLeft > 10 && gameState.turnTimeLeft % 5 === 0) {
          playTick();
        }

        // Play buzzer when time's up
        if (gameState.turnTimeLeft === 0) {
          playBuzzer();
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [gameState.isPlaying, gameState.isPaused, gameState.turnTimeLeft, decrementTimer, playTick, playUrgentTick, playBuzzer]);

  const handleCorrect = () => {
    if (!gameState.isPaused) {
      playSuccess();
      correctGuess();
    }
  };

  const handleSkip = () => {
    if (!gameState.isPaused) {
      playSkip();
      skipNote();
    }
  };

  const handlePause = () => {
    if (gameState.isPaused) {
      resumeGame();
    } else {
      pauseGame();
    }
  };

  const handleAbortGame = () => {
    updateGameState({ gamePhase: 'home' });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const isUrgent = gameState.turnTimeLeft <= 10;
  const availableNotes = gameState.notes.filter(n => !n.guessed && !n.skippedInTurn).length;
  const remainingNotes = gameState.notes.filter(n => !n.guessed).length;

  return (
    <View style={styles.container}>
      {/* Header Badges */}
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            שלב {gameState.currentStage} • {stageNames[gameState.currentStage]}
          </Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{currentTeam.name}</Text>
        </View>
      </View>

      {/* Timer and Score */}
      <View style={styles.timerSection}>
        <Text style={[styles.timer, isUrgent && styles.timerUrgent]}>
          {formatTime(gameState.turnTimeLeft)}
        </Text>
        <Text style={styles.scoreText}>
          נקודות בסיבוב: {gameState.currentTurnScore > 0 ? '+' : ''}{gameState.currentTurnScore}
        </Text>
      </View>

      {/* Pause Controls */}
      <View style={styles.controlsRow}>
        <Pressable
          style={({ pressed }) => [
            styles.controlButton,
            pressed && styles.buttonPressed
          ]}
          onPress={handlePause}
        >
          <Text style={styles.controlButtonText}>
            {gameState.isPaused ? 'המשך' : 'הפסק'}
          </Text>
        </Pressable>

        {gameState.isPaused && (
          <Pressable
            style={({ pressed }) => [
              styles.controlButton,
              styles.abortButton,
              pressed && styles.buttonPressed
            ]}
            onPress={handleAbortGame}
          >
            <Text style={styles.controlButtonText}>יציאה למסך הבית</Text>
          </Pressable>
        )}
      </View>

      {/* Current Note Card */}
      <View style={styles.noteCardContainer}>
        <View style={styles.noteCard}>
          <Text style={styles.noteText}>
            {gameState.isPaused ? 'המשחק מושהה' : (currentNote?.note || 'אין פתקים נוספים')}
          </Text>
          {currentNote && !gameState.isPaused && (
            <Text style={styles.noteIndex}>פתק #{gameState.currentNoteIndex + 1}</Text>
          )}
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            styles.skipButton,
            (!currentNote || gameState.isPaused) && styles.buttonDisabled,
            pressed && styles.buttonPressed
          ]}
          onPress={handleSkip}
          disabled={!currentNote || gameState.isPaused}
        >
          <Text style={styles.actionButtonText}>דלג</Text>
          <Text style={styles.actionButtonScore}>-1</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.actionButton,
            styles.correctButton,
            (!currentNote || gameState.isPaused) && styles.buttonDisabled,
            pressed && styles.buttonPressed
          ]}
          onPress={handleCorrect}
          disabled={!currentNote || gameState.isPaused}
        >
          <Text style={styles.actionButtonText}>נכון!</Text>
          <Text style={styles.actionButtonScore}>+1</Text>
        </Pressable>
      </View>

      {/* Game Info */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {availableNotes} פתקים זמינים בתור • {remainingNotes} פתקים נותרו בשלב
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dbeafe',
    padding: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  badge: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  timerSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  timer: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 8,
  },
  timerUrgent: {
    color: '#ef4444',
  },
  scoreText: {
    fontSize: 14,
    color: '#64748b',
    writingDirection: 'rtl',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 16,
  },
  controlButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  abortButton: {
    backgroundColor: '#ef4444',
    borderColor: '#ef4444',
  },
  controlButtonText: {
    fontSize: 14,
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  noteCardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  noteCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#3b82f6',
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  noteText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#3b82f6',
    textAlign: 'center',
    marginBottom: 16,
    writingDirection: 'rtl',
  },
  noteIndex: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButton: {
    backgroundColor: '#f97316',
  },
  correctButton: {
    backgroundColor: '#22c55e',
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  actionButtonScore: {
    color: 'white',
    fontSize: 14,
    opacity: 0.75,
  },
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
});

export default GameplayScreen;
