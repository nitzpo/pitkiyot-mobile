# React Native Conversion Plan

## Overview
Convert web-based Pitkiyot game to native iOS/Android apps using Expo and React Native.

## Phase 1: Setup Expo Project ✓
1. ✓ Init Expo project with TypeScript
2. ✓ Install deps: @react-navigation/native, @react-native-async-storage/async-storage, expo-av (audio), expo-haptics
3. ✓ Configure RTL support

## Phase 2: Port Game Logic ✓
4. ✓ Copy useGameState.tsx (pure React, works as-is)
5. ✓ Copy types (Team, Note, GameState)
6. ✓ Replace localStorage with AsyncStorage for game state persistence
7. ✓ Port useAudio to expo-av (using haptics as fallback, audio files TODO)
8. ✓ Test game logic works

## Phase 3: Rebuild UI ✓
9. ✓ Create navigation structure (state-based routing in App.tsx)
10. ✓ Rebuild 10 screens with native components (View, Text, Pressable):
    - ✓ HomeScreen
    - ✓ SetupScreen (simplified with sample data)
    - ✓ TeamSelectionScreen
    - ✓ ReadyScreen
    - ✓ GameplayScreen (with timer)
    - ✓ TurnEndScreen
    - ✓ StageEndScreen
    - ✓ GameEndScreen
    - ✓ RulesScreen
    - ✓ SettingsScreen
11. ✓ Build custom UI components (inline styles)
12. ✓ Style with StyleSheet (replaced Tailwind)
13. ✓ Handle Hebrew/RTL with proper text rendering (I18nManager + writingDirection)
14. ✓ Add haptics with expo-haptics (integrated in useAudio)

## Phase 4: Polish
15. Add app icons (app.json + expo assets)
16. Add splash screen
17. Configure app.json (name, bundle IDs, versions)
18. Test iOS Simulator + Android Emulator
19. Test on physical devices

## Phase 5: Accounts & Publishing
20. Create Apple Developer account ($99/yr)
21. Create Google Play Developer account ($25)
22. Write store descriptions + privacy policy
23. Create screenshots
24. Build iOS with EAS (`eas build --platform ios`)
25. Build Android with EAS (`eas build --platform android`)
26. Submit to App Store (`eas submit --platform ios`)
27. Submit to Google Play (`eas submit --platform android`)

## Commands

### Development
```bash
npm install                 # Install dependencies
npm start                   # Start Expo dev server
npm run ios                 # Run on iOS simulator
npm run android             # Run on Android emulator
```

### Building
```bash
npm install -g eas-cli      # Install EAS CLI
eas login                   # Login to Expo account
eas build --platform ios    # Build iOS
eas build --platform android # Build Android
```

### Publishing
```bash
eas submit --platform ios
eas submit --platform android
```

## Timeline
- Development: 4-5 days
- App store review: 1-2 weeks

## Key Differences from Web
- No Tailwind CSS → React Native StyleSheet
- No shadcn-ui → Custom components with View/Text/Pressable
- No localStorage → AsyncStorage
- No HTML audio → expo-av
- No browser APIs → Expo APIs (haptics, etc.)
