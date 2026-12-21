import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  createThread,
  deleteThread,
  getAllThreads,
  initDatabase,
} from './src/db/database';
import { Thread } from './src/types/chat';
import ChatScreen from './src/screens/ChatScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import ThreadListModal from './src/components/ThreadListModal';

function MainApp() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showThreadsModal, setShowThreadsModal] = useState(false);

  const refreshThreads = () => {
    const list = getAllThreads();
    setThreads(list);
    return list;
  };

  useEffect(() => {
    initDatabase();
    const existing = refreshThreads();
    if (existing.length > 0) {
      setActiveThreadId(existing[0].id);
    } else {
      const firstThread = createThread('Percakapan Baru');
      setThreads([firstThread]);
      setActiveThreadId(firstThread.id);
    }
  }, []);

  const handleCreateThread = () => {
    const newThread = createThread('Percakapan Baru');
    refreshThreads();
    setActiveThreadId(newThread.id);
  };

  const handleDeleteThread = (threadId: string) => {
    deleteThread(threadId);
    const remaining = refreshThreads();
    if (threadId === activeThreadId) {
      if (remaining.length > 0) {
        setActiveThreadId(remaining[0].id);
      } else {
        const fresh = createThread('Percakapan Baru');
        setThreads([fresh]);
        setActiveThreadId(fresh.id);
      }
    }
  };

  if (!activeThreadId) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      {showSettings ? (
        <SettingsScreen onBack={() => setShowSettings(false)} />
      ) : (
        <ChatScreen
          threadId={activeThreadId}
          onOpenSettings={() => setShowSettings(true)}
          onOpenThreads={() => {
            refreshThreads();
            setShowThreadsModal(true);
          }}
          onMessagesUpdated={refreshThreads}
        />
      )}

      <ThreadListModal
        visible={showThreadsModal}
        threads={threads}
        activeThreadId={activeThreadId}
        onClose={() => setShowThreadsModal(false)}
        onSelectThread={(id) => setActiveThreadId(id)}
        onCreateThread={handleCreateThread}
        onDeleteThread={handleDeleteThread}
      />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}
