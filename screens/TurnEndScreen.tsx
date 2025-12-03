import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const TurnEndScreen: React.FC = () => {
  const { gameState, nextTurn } = useGameState();
  const { playButtonClick } = useAudio();

  const currentTeam = gameState.teams[gameState.currentTeamIndex];
  const sortedTeams = [...gameState.teams].sort((a, b) => b.score - a.score);
  const nextTeam = gameState.teams[(gameState.currentTeamIndex + 1) % gameState.teams.length];

  const handleNext = () => {
    playButtonClick();
    nextTurn();
  };

  const getRankColor = (index: number) => {
    switch (index) {
      case 0: return '#eab308';
      case 1: return '#9ca3af';
      case 2: return '#fb923c';
      default: return '#cbd5e1';
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        {/* Header */}
        <Text style={styles.title}>סיום תור!</Text>
        <View style={styles.teamBadge}>
          <Text style={styles.teamBadgeText}>{currentTeam.name}</Text>
        </View>

        {/* Turn Score */}
        <View style={styles.scoreCard}>
          <Text style={styles.scoreValue}>
            {gameState.currentTurnScore > 0 ? '+' : ''}{gameState.currentTurnScore}
          </Text>
          <Text style={styles.scoreLabel}>נקודות בתור זה</Text>
        </View>

        {/* Scoreboard */}
        <View style={styles.scoreboard}>
          <Text style={styles.scoreboardTitle}>טבלת נקודות</Text>

          {sortedTeams.map((team, index) => (
            <View
              key={team.id}
              style={[
                styles.teamRow,
                index === 0 && styles.teamRowFirst
              ]}
            >
              <View style={styles.teamInfo}>
                <View style={[styles.rankBadge, { backgroundColor: getRankColor(index) }]}>
                  <Text style={styles.rankText}>{index + 1}</Text>
                </View>
                <Text style={styles.teamName}>{team.name}</Text>
              </View>
              <Text style={styles.teamScore}>{team.score}</Text>
            </View>
          ))}
        </View>

        {/* Next Team Info */}
        <View style={styles.nextTeamCard}>
          <Text style={styles.nextTeamText}>הבא: {nextTeam.name}</Text>
        </View>

        {/* Continue Button */}
        <Pressable
          style={({ pressed }) => [
            styles.continueButton,
            pressed && styles.buttonPressed
          ]}
          onPress={handleNext}
        >
          <Text style={styles.continueButtonText}>המשך למשחק</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 32,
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
    marginBottom: 16,
    writingDirection: 'rtl',
  },
  teamBadge: {
    alignSelf: 'center',
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  teamBadgeText: {
    fontSize: 16,
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  scoreCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    padding: 24,
    marginBottom: 24,
    alignItems: 'center',
  },
  scoreValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 8,
  },
  scoreLabel: {
    fontSize: 16,
    color: '#1e40af',
    writingDirection: 'rtl',
  },
  scoreboard: {
    marginBottom: 24,
  },
  scoreboardTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
    writingDirection: 'rtl',
  },
  teamRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  teamRowFirst: {
    backgroundColor: '#fefce8',
    borderColor: '#fde047',
  },
  teamInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  teamName: {
    fontSize: 16,
    fontWeight: '500',
    writingDirection: 'rtl',
  },
  teamScore: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  nextTeamCard: {
    backgroundColor: '#dcfce7',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  nextTeamText: {
    fontSize: 14,
    color: '#166534',
    writingDirection: 'rtl',
  },
  continueButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  continueButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    writingDirection: 'rtl',
  },
  buttonPressed: {
    opacity: 0.7,
  },
});

export default TurnEndScreen;
