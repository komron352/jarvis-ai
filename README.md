# JARVIS AI

A personal AI voice assistant built with Expo and React Native.

## Current status

- Expo SDK 58 / React Native 0.88
- Android package: `com.komron352.jarvisai`
- First release UI is a demo chat interface. It does not yet connect to an AI provider or implement voice input/output.

## Local development

```bash
npm install
npx expo-doctor
npx expo start
```

## Android APK

The `preview` EAS Build profile is configured to produce an installable APK:

```bash
npx eas-cli@latest build --platform android --profile preview
```

EAS Build requires an Expo account. Check the current plan and build quota before starting a cloud build.

## AI integration

Before enabling real AI responses, configure a server-side API endpoint. Do not put a private AI provider API key in the mobile app bundle.
