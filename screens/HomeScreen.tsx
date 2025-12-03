import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const HomeScreen: React.FC = () => {
  const { updateGameState } = useGameState();
  const { playButtonClick } = useAudio();

  const handleNewGame = () => {
    playButtonClick();
    updateGameState({ gamePhase: 'setup' });
  };

  const handleRules = () => {
    playButtonClick();
    updateGameState({ gamePhase: 'rules' });
  };

  const handleSettings = () => {
    playButtonClick();
    updateGameState({ gamePhase: 'settings' });
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>פתקיות</Text>
          <Text style={styles.subtitle}>משחק קבוצות מהיר ומשעשע</Text>
          <View style={styles.dotsContainer}>
            <View style={[styles.dot, styles.dot1]} />
            <View style={[styles.dot, styles.dot2]} />
            <View style={[styles.dot, styles.dot3]} />
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.buttonPrimary,
              pressed && styles.buttonPressed
            ]}
            onPress={handleNewGame}
          >
            <Text style={styles.buttonTextPrimary}>משחק חדש</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.buttonOutline,
              pressed && styles.buttonPressed
            ]}
            onPress={handleRules}
          >
            <Text style={styles.buttonTextOutline}>חוקים</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.buttonGhost,
              pressed && styles.buttonPressed
            ]}
            onPress={handleSettings}
          >
            <Text style={styles.buttonTextGhost}>הגדרות</Text>
          </Pressable>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>משחק לקבוצות • 3 שלבים • כיף אינסופי</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  titleSection: {
    marginBottom: 48,
    alignItems: 'center',
  },
  title: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 16,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  subtitle: {
    fontSize: 18,
    color: '#64748b',
    fontWeight: '500',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dot1: {
    backgroundColor: '#3b82f6',
  },
  dot2: {
    backgroundColor: '#f97316',
  },
  dot3: {
    backgroundColor: '#22c55e',
  },
  buttonsContainer: {
    gap: 16,
  },
  button: {
    paddingVertical: 20,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#3b82f6',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  buttonGhost: {
    backgroundColor: 'transparent',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonTextPrimary: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    writingDirection: 'rtl',
  },
  buttonTextOutline: {
    color: '#1e293b',
    fontSize: 18,
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  buttonTextGhost: {
    color: '#64748b',
    fontSize: 18,
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  footer: {
    marginTop: 32,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#94a3b8',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
});

export default HomeScreen;
