import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const StageEndScreen: React.FC = () => {
  const { gameState, nextStage } = useGameState();
  const { playButtonClick, playWin } = useAudio();

  const sortedTeams = [...gameState.teams].sort((a, b) => b.score - a.score);
  const stageNames = ['', 'דיבור חופשי', 'מילה אחת', 'פנטומימה'];
  const nextStageNames = ['', '', 'מילה אחת', 'פנטומימה'];

  useEffect(() => {
    playWin();
  }, [playWin]);

  const handleNext = () => {
    playButtonClick();
    nextStage();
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
        <Text style={styles.star}>⭐</Text>
        <Text style={styles.title}>שלב הושלם!</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            שלב {gameState.currentStage}: {stageNames[gameState.currentStage]}
          </Text>
        </View>

        {/* Scoreboard */}
        <View style={styles.scoreboard}>
          <Text style={styles.scoreboardTitle}>טבלת נקודות עד כה</Text>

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

        {gameState.currentStage < 3 ? (
          <>
            {/* Next Stage Info */}
            <View style={styles.nextStageCard}>
              <Text style={styles.nextStageTitle}>השלב הבא:</Text>
              <Text style={styles.nextStageName}>
                שלב {gameState.currentStage + 1}: {nextStageNames[gameState.currentStage + 1]}
              </Text>
              <Text style={styles.nextStageSubtext}>אותם פתקים, חוקים חדשים!</Text>
            </View>

            <Pressable
              style={({ pressed }) => [
                styles.nextButton,
                pressed && styles.buttonPressed
              ]}
              onPress={handleNext}
            >
              <Text style={styles.nextButtonText}>המשך לשלב הבא</Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            style={({ pressed }) => [
              styles.finishButton,
              pressed && styles.buttonPressed
            ]}
            onPress={handleNext}
          >
            <Text style={styles.finishButtonText}>סיים משחק!</Text>
          </Pressable>
        )}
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
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  star: {
    fontSize: 64,
    textAlign: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    writingDirection: 'rtl',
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
    padding: 16,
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
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  teamName: {
    fontSize: 18,
    fontWeight: '500',
    writingDirection: 'rtl',
  },
  teamScore: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  nextStageCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  nextStageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e3a8a',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  nextStageName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1e40af',
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  nextStageSubtext: {
    fontSize: 14,
    color: '#1e40af',
    writingDirection: 'rtl',
  },
  nextButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  nextButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    writingDirection: 'rtl',
  },
  finishButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  finishButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    writingDirection: 'rtl',
  },
  buttonPressed: {
    opacity: 0.7,
  },
});

export default StageEndScreen;
