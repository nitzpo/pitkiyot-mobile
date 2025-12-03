import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const TeamSelectionScreen: React.FC = () => {
  const { gameState, updateGameState } = useGameState();
  const { playButtonClick } = useAudio();
  const [animationStep, setAnimationStep] = useState<'spinning' | 'selected' | 'done'>('spinning');
  const [highlightedTeamIndex, setHighlightedTeamIndex] = useState(0);

  useEffect(() => {
    // Start the spinning animation
    const spinInterval = setInterval(() => {
      setHighlightedTeamIndex(prev => (prev + 1) % gameState.teams.length);
    }, 200);

    // Stop spinning after 2 seconds and show the selected team
    const stopSpinTimeout = setTimeout(() => {
      clearInterval(spinInterval);
      setHighlightedTeamIndex(gameState.currentTeamIndex);
      setAnimationStep('selected');
      playButtonClick();
    }, 2000);

    // Move to ready screen after showing selection
    const completeTimeout = setTimeout(() => {
      setAnimationStep('done');
      updateGameState({ gamePhase: 'ready' });
    }, 4000);

    return () => {
      clearInterval(spinInterval);
      clearTimeout(stopSpinTimeout);
      clearTimeout(completeTimeout);
    };
  }, [gameState.teams.length, gameState.currentTeamIndex, updateGameState, playButtonClick]);

  const selectedTeam = gameState.teams[gameState.currentTeamIndex];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sparkle}>✨</Text>
        <Text style={styles.title}>בחירת קבוצה מתחילה</Text>
        <Text style={styles.sparkle}>✨</Text>
      </View>

      <Text style={styles.subtitle}>
        {animationStep === 'spinning' && 'מגריל קבוצה מתחילה...'}
        {animationStep === 'selected' && 'הקבוצה הנבחרת היא:'}
      </Text>

      <View style={styles.teamsContainer}>
        {gameState.teams.map((team, index) => {
          const isHighlighted = highlightedTeamIndex === index;
          const isSelected = animationStep === 'selected' && index === gameState.currentTeamIndex;

          return (
            <View
              key={team.id}
              style={[
                styles.teamCard,
                isHighlighted && animationStep === 'spinning' && styles.teamCardHighlighted,
                isSelected && styles.teamCardSelected,
                !isHighlighted && !isSelected && styles.teamCardNormal
              ]}
            >
              <View style={styles.teamContent}>
                {isSelected && <Text style={styles.crown}>👑</Text>}
                <Text style={[styles.teamName, isSelected && styles.teamNameSelected]}>
                  {team.name}
                </Text>
                {isSelected && <Text style={styles.crown}>👑</Text>}
              </View>

              {isSelected && (
                <View style={styles.selectedBadge}>
                  <Text style={styles.selectedBadgeText}>קבוצה מתחילה!</Text>
                </View>
              )}
            </View>
          );
        })}
      </View>

      {animationStep === 'selected' && (
        <View style={styles.footer}>
          <Text style={styles.celebration}>🎉 {selectedTeam.name} מתחילה! 🎉</Text>
          <Text style={styles.footerSubtext}>מיד מתחילים...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ede9fe',
    padding: 16,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    gap: 8,
  },
  sparkle: {
    fontSize: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#581c87',
    writingDirection: 'rtl',
  },
  subtitle: {
    fontSize: 18,
    textAlign: 'center',
    color: '#64748b',
    marginBottom: 32,
    writingDirection: 'rtl',
  },
  teamsContainer: {
    gap: 16,
    marginBottom: 32,
  },
  teamCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 24,
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  teamCardNormal: {
    backgroundColor: '#f8fafc',
    borderColor: '#cbd5e1',
  },
  teamCardHighlighted: {
    backgroundColor: '#fef3c7',
    borderColor: '#fbbf24',
    transform: [{ scale: 1.05 }],
  },
  teamCardSelected: {
    backgroundColor: '#d1fae5',
    borderColor: '#10b981',
    transform: [{ scale: 1.1 }],
  },
  teamContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  crown: {
    fontSize: 24,
  },
  teamName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#374151',
    writingDirection: 'rtl',
  },
  teamNameSelected: {
    color: '#047857',
  },
  selectedBadge: {
    backgroundColor: '#a7f3d0',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#10b981',
    marginTop: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    alignSelf: 'center',
  },
  selectedBadgeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#047857',
    writingDirection: 'rtl',
  },
  footer: {
    alignItems: 'center',
  },
  celebration: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#047857',
    marginBottom: 8,
    textAlign: 'center',
  },
  footerSubtext: {
    fontSize: 16,
    color: '#64748b',
    writingDirection: 'rtl',
  },
});

export default TeamSelectionScreen;
