import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { AIProvider } from '../types/chat';

const keyName = (provider: AIProvider) => `api_key_${provider}`;

export async function saveApiKey(provider: AIProvider, key: string): Promise<void> {
  const cleaned = key.trim();
  if (!cleaned) return;
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(keyName(provider), cleaned);
    }
    return;
  }
  await SecureStore.setItemAsync(keyName(provider), cleaned);
}

export async function getApiKey(provider: AIProvider): Promise<string | null> {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(keyName(provider));
    }
    return null;
  }
  return await SecureStore.getItemAsync(keyName(provider));
}

export async function deleteApiKey(provider: AIProvider): Promise<void> {
  if (Platform.OS === 'web') {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(keyName(provider));
    }
    return;
  }
  await SecureStore.deleteItemAsync(keyName(provider));
}

export async function hasApiKey(provider: AIProvider): Promise<boolean> {
  const value = await getApiKey(provider);
  return Boolean(value && value.trim().length > 0);
}
