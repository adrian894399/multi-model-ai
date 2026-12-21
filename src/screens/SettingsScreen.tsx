import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PROVIDER_LIST } from '../constants/models';
import { AIProvider } from '../types/chat';
import { deleteApiKey, hasApiKey, saveApiKey } from '../services/keyStorage';

interface SettingsScreenProps {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [savedStatus, setSavedStatus] = useState<Record<AIProvider, boolean>>({
    openai: false,
    anthropic: false,
    google: false,
    openrouter: false,
  });
  const [inputs, setInputs] = useState<Record<AIProvider, string>>({
    openai: '',
    anthropic: '',
    google: '',
    openrouter: '',
  });
  const [busyProvider, setBusyProvider] = useState<AIProvider | null>(null);

  const loadKeyStatuses = async () => {
    const [openai, anthropic, google, openrouter] = await Promise.all([
      hasApiKey('openai'),
      hasApiKey('anthropic'),
      hasApiKey('google'),
      hasApiKey('openrouter'),
    ]);
    setSavedStatus({ openai, anthropic, google, openrouter });
  };

  useEffect(() => {
    void loadKeyStatuses();
  }, []);

  const handleSave = async (provider: AIProvider, name: string) => {
    const trimmed = inputs[provider].trim();
    if (!trimmed) {
      Alert.alert('Input Kosong', `Masukkan API Key untuk ${name} terlebih dahulu.`);
      return;
    }

    try {
      setBusyProvider(provider);
      await saveApiKey(provider, trimmed);
      // Segera kosongkan input state agar API key tidak menetap di memori React
      setInputs((prev) => ({ ...prev, [provider]: '' }));
      await loadKeyStatuses();
      Alert.alert('Tersimpan', `API Key ${name} berhasil disimpan secara terenkripsi.`);
    } catch {
      Alert.alert('Gagal', `Gagal menyimpan API Key ${name}.`);
    } finally {
      setBusyProvider(null);
    }
  };

  const handleDelete = (provider: AIProvider, name: string) => {
    Alert.alert('Hapus API Key', `Hapus API Key ${name} dari penyimpanan aman?`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            setBusyProvider(provider);
            await deleteApiKey(provider);
            await loadKeyStatuses();
            Alert.alert('Dihapus', `API Key ${name} berhasil dihapus.`);
          } catch {
            Alert.alert('Gagal', `Gagal menghapus API Key ${name}.`);
          } finally {
            setBusyProvider(null);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backBtnText}>← Kembali</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>API Keys (BYOK)</Text>
          <Text style={styles.watermark}>Adrian Akbar Firdaus - 41155050240017</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>Bring Your Own Key (BYOK)</Text>
            <Text style={styles.infoText}>
              API Key disimpan terenkripsi di tingkat OS (Keychain / Keystore via
              expo-secure-store), tidak disimpan di SQLite, dan dikirim langsung ke
              endpoint resmi masing-masing provider AI.
            </Text>
          </View>

          {PROVIDER_LIST.map((item) => {
            const isSaved = savedStatus[item.provider];
            const isBusy = busyProvider === item.provider;

            return (
              <View key={item.provider} style={styles.card}>
                <View style={styles.cardHeader}>
                  <View style={styles.providerTitleRow}>
                    <Text style={styles.providerName}>{item.name}</Text>
                    {item.isFree && (
                      <View style={styles.freeBadge}>
                        <Text style={styles.freeBadgeText}>GRATIS</Text>
                      </View>
                    )}
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      isSaved ? styles.statusSaved : styles.statusEmpty,
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        isSaved ? styles.statusTextSaved : styles.statusTextEmpty,
                      ]}
                    >
                      {isSaved ? 'Tersimpan' : 'Belum diatur'}
                    </Text>
                  </View>
                </View>

                <Text style={styles.hintText}>{item.hint}</Text>

                <TextInput
                  style={styles.input}
                  placeholder={
                    isSaved
                      ? `Masukkan key baru untuk mengganti (${item.placeholder})`
                      : `Masukkan API Key (${item.placeholder})`
                  }
                  placeholderTextColor="#9CA3AF"
                  value={inputs[item.provider]}
                  onChangeText={(val) =>
                    setInputs((prev) => ({ ...prev, [item.provider]: val }))
                  }
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!isBusy}
                />

                <View style={styles.btnRow}>
                  <TouchableOpacity
                    style={[styles.saveBtn, isBusy && styles.btnDisabled]}
                    onPress={() => void handleSave(item.provider, item.name)}
                    disabled={isBusy}
                  >
                    <Text style={styles.saveBtnText}>
                      {isBusy ? 'Menyimpan...' : isSaved ? 'Perbarui Key' : 'Simpan Key'}
                    </Text>
                  </TouchableOpacity>

                  {isSaved && (
                    <TouchableOpacity
                      style={[styles.deleteBtn, isBusy && styles.btnDisabled]}
                      onPress={() => handleDelete(item.provider, item.name)}
                      disabled={isBusy}
                    >
                      <Text style={styles.deleteBtnText}>Hapus</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          })}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  backBtn: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  backBtnText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  headerCenter: { alignItems: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111827' },
  watermark: { fontSize: 11, fontWeight: '600', color: '#2563EB', marginTop: 2 },
  headerSpacer: { width: 72 },
  scrollContent: { padding: 16, gap: 14, paddingBottom: 32 },
  infoBox: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB',
  },
  infoTitle: { fontSize: 14, fontWeight: '700', color: '#1E3A8A', marginBottom: 4 },
  infoText: { fontSize: 13, color: '#1E40AF', lineHeight: 19 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  providerTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, flexWrap: 'wrap' },
  providerName: { fontSize: 15, fontWeight: '700', color: '#111827' },
  freeBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  freeBadgeText: { fontSize: 10, fontWeight: '700', color: '#1D4ED8' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  statusSaved: { backgroundColor: '#DCFCE7' },
  statusEmpty: { backgroundColor: '#F3F4F6' },
  statusText: { fontSize: 11, fontWeight: '700' },
  statusTextSaved: { color: '#15803D' },
  statusTextEmpty: { color: '#6B7280' },
  hintText: { fontSize: 12, color: '#6B7280' },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#111827',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  btnRow: { flexDirection: 'row', gap: 10 },
  saveBtn: {
    flex: 1,
    backgroundColor: '#2563EB',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  saveBtnText: { color: '#FFFFFF', fontWeight: '600', fontSize: 14 },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
  },
  deleteBtnText: { color: '#DC2626', fontWeight: '600', fontSize: 14 },
  btnDisabled: { opacity: 0.6 },
});
