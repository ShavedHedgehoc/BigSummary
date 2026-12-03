import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const API_URL_KEY = 'customApiUrl';
export const DEFAULT_API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/trpc/public';

export const apiUrlStorage = {
  async getApiUrl(): Promise<string> {
    const saved =
      Platform.OS === 'web'
        ? typeof localStorage !== 'undefined'
          ? localStorage.getItem(API_URL_KEY)
          : null
        : await SecureStore.getItemAsync(API_URL_KEY);
    return saved?.trim() || DEFAULT_API_URL;
  },

  async setApiUrl(url: string): Promise<void> {
    const clean = url.trim().replace(/\/+$/, '');
    if (!clean || clean === DEFAULT_API_URL) {
      await this.resetApiUrl();
      return;
    }
    if (Platform.OS === 'web') {
      localStorage.setItem(API_URL_KEY, clean);
      return;
    }
    await SecureStore.setItemAsync(API_URL_KEY, clean);
  },

  async resetApiUrl(): Promise<void> {
    if (Platform.OS === 'web') {
      localStorage.removeItem(API_URL_KEY);
      return;
    }
    await SecureStore.deleteItemAsync(API_URL_KEY);
  },
};
