# JARVIS AI

A personal AI voice assistant built with Expo and React Native.

## Current status

- Expo SDK 58 / React Native 0.88
- Android package: `com.komron352.jarvisai`
- The first release includes a premium chat UI. AI replies and voice input/output still need provider and server configuration.

## Run on Android with Expo Go

Use an Expo Go build that supports SDK 58.

In the GitHub Codespace terminal, run:

```bash
git pull origin main
rm -f package-lock.json
npm install
npx expo-doctor
npx expo start --tunnel --clear
```

If the terminal asks whether to use another port, enter `Y`. Keep the terminal running. Open the Expo Go app on Android and scan the new QR code. If QR scanning is unreliable, copy the `exp://...` link printed under "Metro waiting on" and use Expo Go's option to enter a URL manually. The phone and Codespace must have working internet access.

## Build an installable Android APK

The `preview` EAS Build profile creates an APK.

```bash
npx eas-cli@latest login
npx eas-cli@latest build:configure
npx eas-cli@latest build --platform android --profile preview
```

Follow the prompts in the terminal. EAS Build requires an Expo account and may require an available build quota. When the cloud build finishes, open the build URL and install the APK on Android.

## AI integration

Before enabling real AI responses, configure a server-side API endpoint. Do not put a private AI provider API key in the mobile app bundle.
