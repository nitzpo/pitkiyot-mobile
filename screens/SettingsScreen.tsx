import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable, Switch, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useGameState } from '../hooks/useGameState';
import { useAudio } from '../hooks/useAudio';

const SettingsScreen: React.FC = () => {
  const { updateGameState } = useGameState();
  const { playButtonClick } = useAudio();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [tickerEnabled, setTickerEnabled] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const sound = await AsyncStorage.getItem('soundEnabled');
      const ticker = await AsyncStorage.getItem('tickerEnabled');
      if (sound !== null) setSoundEnabled(JSON.parse(sound));
      if (ticker !== null) setTickerEnabled(JSON.parse(ticker));
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const toggleSound = async (value: boolean) => {
    setSoundEnabled(value);
    try {
      await AsyncStorage.setItem('soundEnabled', JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save sound setting:', error);
    }
  };

  const toggleTicker = async (value: boolean) => {
    setTickerEnabled(value);
    try {
      await AsyncStorage.setItem('tickerEnabled', JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save ticker setting:', error);
    }
  };

  const handleBack = () => {
    playButtonClick();
    updateGameState({ gamePhase: 'home' });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>⚙️</Text>
        <Text style={styles.title}>הגדרות</Text>

        {/* Sound Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>קול והפטיקה</Text>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>אפקטי קול</Text>
              <Text style={styles.settingDescription}>
                הפעל/כבה אפקטי קול והפטיקה במשחק
              </Text>
            </View>
            <Switch
              value={soundEnabled}
              onValueChange={toggleSound}
              trackColor={{ false: '#cbd5e1', true: '#3b82f6' }}
              thumbColor={soundEnabled ? '#ffffff' : '#f4f3f4'}
            />
          </View>

          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={styles.settingLabel}>טיק-טק</Text>
              <Text style={styles.settingDescription}>
                אפקט קול למשך הטיימר
              </Text>
            </View>
            <Switch
              value={tickerEnabled}
              onValueChange={toggleTicker}
              trackColor={{ false: '#cbd5e1', true: '#3b82f6' }}
              thumbColor={tickerEnabled ? '#ffffff' : '#f4f3f4'}
              disabled={!soundEnabled}
            />
          </View>
        </View>

        {/* App Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>אודות</Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>פתקיות - משחק קבוצות</Text>
            <Text style={styles.infoText}>גרסה 1.0.0</Text>
            <Text style={styles.infoSubtext}>
              משחק מהנה למסיבות ומפגשים חברתיים
            </Text>
          </View>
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
    marginBottom: 16,
    writingDirection: 'rtl',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    writingDirection: 'rtl',
  },
  settingDescription: {
    fontSize: 14,
    color: '#64748b',
    writingDirection: 'rtl',
  },
  infoCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    marginBottom: 4,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  infoSubtext: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 8,
    textAlign: 'center',
    writingDirection: 'rtl',
  },
  backButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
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

export default SettingsScreen;
