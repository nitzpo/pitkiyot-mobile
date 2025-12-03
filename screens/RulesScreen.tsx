import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const RulesScreen: React.FC = () => {
  const { updateGameState } = useGameState();
  const { playButtonClick } = useAudio();

  const handleBack = () => {
    playButtonClick();
    updateGameState({ gamePhase: 'home' });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>📖</Text>
        <Text style={styles.title}>חוקי המשחק</Text>

        {/* Goal */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>מטרת המשחק</Text>
          <Text style={styles.text}>
            המטרה היא לנחש כמה שיותר פתקים במהלך שלושה שלבים. כל שלב מגביל את אופן מתן הרמזים.
          </Text>
        </View>

        {/* Stages */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>שלבי המשחק</Text>

          <View style={[styles.stageCard, styles.stageBlue]}>
            <Text style={styles.stageTitle}>שלב 1: דיבור חופשי</Text>
            <Text style={styles.stageText}>
              ניתן לתאר את הפתק במילים חופשיות, אסור לומר את המילה עצמה או חלק ממנה.
            </Text>
          </View>

          <View style={[styles.stageCard, styles.stageOrange]}>
            <Text style={styles.stageTitle}>שלב 2: מילה אחת</Text>
            <Text style={styles.stageText}>
              מותר לומר רק מילה אחת לכל פתק. ניתן לחזור על המילה בטונים שונים.
            </Text>
          </View>

          <View style={[styles.stageCard, styles.stageGreen]}>
            <Text style={styles.stageTitle}>שלב 3: פנטומימה</Text>
            <Text style={styles.stageText}>
              מותר רק להשתמש בתנועות גוף וחיקוי. אסור להוציא קולות או להצביע על חפצים.
            </Text>
          </View>
        </View>

        {/* Scoring */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ניקוד</Text>
          <Text style={styles.bulletText}>• נחש נכון: +1 נקודה</Text>
          <Text style={styles.bulletText}>• דילוג: -1 נקודה</Text>
          <Text style={styles.bulletText}>• הפרת חוק: -1 נקודה (נחשב כדילוג)</Text>
        </View>

        {/* Winning */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>זכייה</Text>
          <Text style={styles.text}>
            הקבוצה עם הניקוד הגבוה ביותר בסיום שלושת השלבים מנצחת!
          </Text>
        </View>

        {/* Back Button */}
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.buttonPressed
          ]}
          onPress={handleBack}
        >
          <Text style={styles.backButtonText}>חזור לתפריט הראשי</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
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
  icon: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    writingDirection: 'rtl',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 12,
    writingDirection: 'rtl',
  },
  text: {
    fontSize: 16,
    color: '#64748b',
    lineHeight: 24,
    writingDirection: 'rtl',
  },
  stageCard: {
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  stageBlue: {
    backgroundColor: '#eff6ff',
  },
  stageOrange: {
    backgroundColor: '#fff7ed',
  },
  stageGreen: {
    backgroundColor: '#f0fdf4',
  },
  stageTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  stageText: {
    fontSize: 14,
    lineHeight: 20,
    writingDirection: 'rtl',
  },
  bulletText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 8,
    writingDirection: 'rtl',
  },
  backButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  backButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    writingDirection: 'rtl',
  },
  buttonPressed: {
    opacity: 0.7,
  },
});

export default RulesScreen;
