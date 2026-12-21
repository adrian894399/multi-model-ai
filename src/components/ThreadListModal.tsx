import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Thread } from '../types/chat';

interface ThreadListModalProps {
  visible: boolean;
  threads: Thread[];
  activeThreadId: string;
  onClose: () => void;
  onSelectThread: (threadId: string) => void;
  onCreateThread: () => void;
  onDeleteThread: (threadId: string) => void;
}

function formatShortTime(ts: number): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(ts));
  } catch {
    return '';
  }
}

export default function ThreadListModal({
  visible,
  threads,
  activeThreadId,
  onClose,
  onSelectThread,
  onCreateThread,
  onDeleteThread,
}: ThreadListModalProps) {
  const confirmDelete = (thread: Thread) => {
    Alert.alert(
      'Hapus Riwayat',
      `Hapus percakapan "${thread.title}" beserta seluruh pesannya?`,
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: () => onDeleteThread(thread.id),
        },
      ]
    );
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Riwayat Percakapan</Text>
            <Text style={styles.watermark}>Adrian Akbar Firdaus - 41155050240017</Text>
          </View>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Text style={styles.closeBtnText}>Tutup</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.newBtnWrap}>
          <TouchableOpacity
            style={styles.newBtn}
            onPress={() => {
              onCreateThread();
              onClose();
            }}
          >
            <Text style={styles.newBtnText}>+ Percakapan Baru</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={threads}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Belum ada riwayat percakapan.</Text>
          }
          renderItem={({ item }) => {
            const isActive = item.id === activeThreadId;
            return (
              <View style={[styles.threadRow, isActive && styles.threadRowActive]}>
                <TouchableOpacity
                  style={styles.threadMain}
                  onPress={() => {
                    onSelectThread(item.id);
                    onClose();
                  }}
                >
                  <Text
                    style={[styles.threadTitle, isActive && styles.threadTitleActive]}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>
                  <Text style={styles.threadDate}>{formatShortTime(item.updatedAt)}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => confirmDelete(item)}
                >
                  <Text style={styles.deleteBtnText}>Hapus</Text>
                </TouchableOpacity>
              </View>
            );
          }}
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: { fontSize: 18, fontWeight: '700', color: '#111827' },
  watermark: { fontSize: 12, fontWeight: '600', color: '#2563EB', marginTop: 2 },
  closeBtn: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  closeBtnText: { fontSize: 13, fontWeight: '600', color: '#374151' },
  newBtnWrap: { padding: 16, paddingBottom: 8 },
  newBtn: {
    backgroundColor: '#2563EB',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  newBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  listContent: { padding: 16, gap: 10 },
  emptyText: { textAlign: 'center', color: '#9CA3AF', marginTop: 40, fontSize: 14 },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  threadRowActive: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  threadMain: { flex: 1, marginRight: 10 },
  threadTitle: { fontSize: 15, fontWeight: '600', color: '#111827' },
  threadTitleActive: { color: '#1D4ED8' },
  threadDate: { fontSize: 12, color: '#6B7280', marginTop: 3 },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  deleteBtnText: { color: '#DC2626', fontSize: 12, fontWeight: '600' },
});
