import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';
import { Note } from '../hooks/useGameState';

// Sample data for testing
const SAMPLE_TEAMS = ['קבוצה א', 'קבוצה ב', 'קבוצה ג'];
const SAMPLE_NOTES: Note[] = [
  { note: 'תפוח', categories: [], family_friendly: true },
  { note: 'כדורגל', categories: [], family_friendly: true },
  { note: 'שוקולד', categories: [], family_friendly: true },
  { note: 'ים', categories: [], family_friendly: true },
  { note: 'חתול', categories: [], family_friendly: true },
  { note: 'פיצה', categories: [], family_friendly: true },
  { note: 'ספר', categories: [], family_friendly: true },
  { note: 'מכונית', categories: [], family_friendly: true },
  { note: 'גיטרה', categories: [], family_friendly: true },
  { note: 'שמש', categories: [], family_friendly: true },
  { note: 'עוגה', categories: [], family_friendly: true },
  { note: 'כדור', categories: [], family_friendly: true },
  { note: 'פרח', categories: [], family_friendly: true },
  { note: 'עץ', categories: [], family_friendly: true },
  { note: 'בית', categories: [], family_friendly: true },
];

const SetupScreen: React.FC = () => {
  const { addTeam, setNotes, startGame, updateGameState } = useGameState();
  const { playButtonClick } = useAudio();

  const handleQuickStart = () => {
    // Add sample teams
    SAMPLE_TEAMS.forEach(teamName => addTeam(teamName));

    // Add sample notes
    setNotes(SAMPLE_NOTES);

    // Start the game
    playButtonClick();
    startGame();
  };

  const handleBack = () => {
    playButtonClick();
    updateGameState({ gamePhase: 'home' });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>הגדרת המשחק</Text>

        {/* Quick Start Info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>התחלה מהירה</Text>
          <Text style={styles.infoText}>
            לחץ על "התחל משחק" להתחיל משחק עם:
          </Text>
          <Text style={styles.bulletText}>• 3 קבוצות</Text>
          <Text style={styles.bulletText}>• 15 פתקים לדוגמה</Text>
          <Text style={styles.infoNote}>
            (מסכי הגדרה מלאים יתווספו בגרסה הבאה)
          </Text>
        </View>

        {/* Sample Data Preview */}
        <View style={styles.previewCard}>
          <Text style={styles.previewTitle}>קבוצות:</Text>
          <Text style={styles.previewText}>{SAMPLE_TEAMS.join(' • ')}</Text>

          <Text style={styles.previewTitle}>פתקים לדוגמה:</Text>
          <Text style={styles.previewText}>
            {SAMPLE_NOTES.slice(0, 5).map(n => n.note).join(' • ')} ועוד...
          </Text>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.startButton,
              pressed && styles.buttonPressed
            ]}
            onPress={handleQuickStart}
          >
            <Text style={styles.startButtonText}>התחל משחק</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.buttonPressed
            ]}
            onPress={handleBack}
          >
            <Text style={styles.backButtonText}>ביטול</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    writingDirection: 'rtl',
  },
  infoCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  infoText: {
    fontSize: 16,
    color: '#1e40af',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  bulletText: {
    fontSize: 14,
    color: '#1e40af',
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  infoNote: {
    fontSize: 12,
    color: '#64748b',
    fontStyle: 'italic',
    marginTop: 8,
    writingDirection: 'rtl',
  },
  previewCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  previewTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginTop: 8,
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  previewText: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  buttonsContainer: {
    gap: 12,
  },
  startButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  startButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    writingDirection: 'rtl',
  },
  backButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#1e293b',
    fontSize: 18,
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  buttonPressed: {
    opacity: 0.7,
  },
});

export default SetupScreen;
