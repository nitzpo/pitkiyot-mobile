import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const ReadyScreen: React.FC = () => {
  const { gameState, startTurn } = useGameState();
  const { playButtonClick } = useAudio();

  const currentTeam = gameState.teams[gameState.currentTeamIndex];
  const stageNames = ['', 'דיבור חופשי', 'מילה אחת', 'פנטומימה'];
  const stageDescriptions = [
    '',
    'תאר את הפתק במילים - אסור לומר את הפתק או חלק ממנו',
    'רק מילה אחת לכל פתק - אפשר לחזור על המילה בטונים שונים',
    'רק תנועות גוף - אסור לדבר או להוציא קולות'
  ];

  const unguessedNotes = gameState.notes.filter(note => !note.guessed);

  const handleReady = () => {
    playButtonClick();
    startTurn();
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Stage Badge */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            שלב {gameState.currentStage} • {stageNames[gameState.currentStage]}
          </Text>
        </View>

        {/* Team Name */}
        <Text style={styles.teamName}>התור של {currentTeam.name}</Text>
        <Text style={styles.notesRemaining}>{unguessedNotes.length} פתקים נותרו</Text>

        {/* Stage Rules */}
        <View style={styles.rulesCard}>
          <Text style={styles.rulesTitle}>חוקי השלב:</Text>
          <Text style={styles.rulesText}>
            {stageDescriptions[gameState.currentStage]}
          </Text>
        </View>

        {/* Game Info Grid */}
        <View style={styles.infoGrid}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabelCorrect}>נכון</Text>
            <Text style={styles.infoValue}>+1 נקודה</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabelSkip}>דלג</Text>
            <Text style={styles.infoValue}>-1 נקודה</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabelTime}>זמן</Text>
            <Text style={styles.infoValue}>60 שניות</Text>
          </View>
        </View>

        {/* Ready Button */}
        <Pressable
          style={({ pressed }) => [
            styles.readyButton,
            pressed && styles.buttonPressed
          ]}
          onPress={handleReady}
        >
          <Text style={styles.readyButtonText}>מוכנים? התחילו!</Text>
        </Pressable>

        {/* Footer */}
        <Text style={styles.footer}>העבר את הטלפון לשחקן שנותן רמזים</Text>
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
    maxWidth: 480,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  badge: {
    alignSelf: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  badgeText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  teamName: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  notesRemaining: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
    marginBottom: 24,
    writingDirection: 'rtl',
  },
  rulesCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  rulesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e3a8a',
    marginBottom: 8,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  rulesText: {
    fontSize: 14,
    color: '#1e40af',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  infoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  infoItem: {
    alignItems: 'center',
  },
  infoLabelCorrect: {
    fontSize: 14,
    fontWeight: '600',
    color: '#22c55e',
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  infoLabelSkip: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f97316',
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  infoLabelTime: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  infoValue: {
    fontSize: 14,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  readyButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
  },
  readyButtonText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
    writingDirection: 'rtl',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  footer: {
    fontSize: 12,
    color: '#94a3b8',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
});

export default ReadyScreen;
