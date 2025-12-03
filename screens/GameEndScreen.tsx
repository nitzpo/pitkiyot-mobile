import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const GameEndScreen: React.FC = () => {
  const { gameState, resetGame, updateGameState } = useGameState();
  const { playButtonClick, playWin } = useAudio();

  const sortedTeams = [...gameState.teams].sort((a, b) => b.score - a.score);
  const winner = sortedTeams[0];

  useEffect(() => {
    playWin();
  }, [playWin]);

  const handlePlayAgain = () => {
    playButtonClick();
    updateGameState({ gamePhase: 'setup' });
  };

  const handleMainMenu = () => {
    playButtonClick();
    resetGame();
  };

  const getRankEmoji = (index: number) => {
    switch (index) {
      case 0: return '👑';
      case 1: return '🥈';
      case 2: return '🥉';
      default: return '';
    }
  };

  const getRankColor = (index: number) => {
    switch (index) {
      case 0: return { bg: '#fefce8', border: '#fde047' };
      case 1: return { bg: '#f8fafc', border: '#cbd5e1' };
      case 2: return { bg: '#fff7ed', border: '#fdba74' };
      default: return { bg: '#ffffff', border: '#e2e8f0' };
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        {/* Winner Section */}
        <View style={styles.winnerSection}>
          <Text style={styles.trophy}>🏆</Text>
          <Text style={styles.winnerName}>{winner.name}</Text>
          <Text style={styles.winnerLabel}>המנצחת!</Text>
          <Text style={styles.winnerScore}>עם {winner.score} נקודות</Text>
        </View>

        {/* Final Scoreboard */}
        <View style={styles.scoreboard}>
          <Text style={styles.scoreboardTitle}>תוצאות סופיות</Text>

          {sortedTeams.map((team, index) => {
            const colors = getRankColor(index);
            return (
              <View
                key={team.id}
                style={[
                  styles.teamRow,
                  {
                    backgroundColor: colors.bg,
                    borderColor: colors.border,
                  },
                  index === 0 && styles.teamRowWinner
                ]}
              >
                <View style={styles.teamInfo}>
                  <Text style={styles.rankEmoji}>{getRankEmoji(index)}</Text>
                  <View>
                    <Text style={styles.teamName}>{team.name}</Text>
                    <Text style={styles.teamRank}>מקום {index + 1}</Text>
                  </View>
                </View>
                <Text style={styles.teamScore}>{team.score}</Text>
              </View>
            );
          })}
        </View>

        {/* Game Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>סיכום המשחק</Text>
          <Text style={styles.summaryText}>
            3 שלבים • {gameState.notes.length} פתקים • {gameState.teams.length} קבוצות
          </Text>
          <Text style={styles.summaryEmoji}>משחק מהנה לכולם! 🎉</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonsContainer}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.buttonPrimary,
              pressed && styles.buttonPressed
            ]}
            onPress={handlePlayAgain}
          >
            <Text style={styles.buttonTextPrimary}>שחקו שוב</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.button,
              styles.buttonOutline,
              pressed && styles.buttonPressed
            ]}
            onPress={handleMainMenu}
          >
            <Text style={styles.buttonTextOutline}>תפריט ראשי</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fffbeb',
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
    shadowRadius: 12,
    elevation: 8,
  },
  winnerSection: {
    alignItems: 'center',
    marginBottom: 32,
  },
  trophy: {
    fontSize: 64,
    marginBottom: 16,
  },
  winnerName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#a16207',
    marginBottom: 8,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  winnerLabel: {
    fontSize: 24,
    fontWeight: '600',
    color: '#ca8a04',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  winnerScore: {
    fontSize: 16,
    color: '#64748b',
    writingDirection: 'rtl',
  },
  scoreboard: {
    marginBottom: 24,
  },
  scoreboardTitle: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 16,
    writingDirection: 'rtl',
  },
  teamRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  teamRowWinner: {
    shadowColor: '#eab308',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  teamInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  rankEmoji: {
    fontSize: 24,
  },
  teamName: {
    fontSize: 18,
    fontWeight: '600',
    writingDirection: 'rtl',
  },
  teamRank: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
    writingDirection: 'rtl',
  },
  teamScore: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  summaryCard: {
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e40af',
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  summaryText: {
    fontSize: 14,
    color: '#1e40af',
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  summaryEmoji: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  buttonsContainer: {
    gap: 12,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#3b82f6',
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#cbd5e1',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonTextPrimary: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    writingDirection: 'rtl',
  },
  buttonTextOutline: {
    color: '#1e293b',
    fontSize: 18,
    fontWeight: '600',
    writingDirection: 'rtl',
  },
});

export default GameEndScreen;
