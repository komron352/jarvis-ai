# JARVIS AI

Personal AI Voice Assistant for Android and iOS.

## Current status
The first Expo + React Native + TypeScript prototype is in place. It includes a dark JARVIS-style home screen and a local demo chat.

**Important:** The chat is not connected to an AI model yet. Voice input, spoken replies, accounts, persistent memory, and Android device actions are planned for later phases.

## Run the project
```bash
npm install
npx expo start
```

## Build an Android APK with EAS
```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

## Security
Never put private AI API keys or Supabase service-role keys in the mobile app. Send AI requests through a secured backend.

## Roadmap
1. First interface and demo chat
2. Secure AI backend and Tajik/Russian/English responses
3. Speech recognition and text-to-speech
4. User accounts and memory
5. Android actions with explicit permissions
6. Public release
