import type { ExpoConfig } from 'expo/config';
import pkg from './package.json';

const config: ExpoConfig = {
  name: 'Электросводка ТСД',
  slug: 'summary-tsd',
  version: pkg.version,
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic', // позволяет системной теме работать корректно
  ios: {
    supportsTablet: true,
  },
  android: {
    package: 'ru.unicosmetic.summarytsd',
    versionCode: 1,
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
  },
  plugins: [
    [
      'expo-build-properties',
      {
        android: {
          usesCleartextTraffic: true,
        },
      },
    ],
  ],
};

export default config;
