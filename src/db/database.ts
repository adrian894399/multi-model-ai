import * as SQLite from 'expo-sqlite';
import { Message, Thread } from '../types/chat';

const db = SQLite.openDatabaseSync('ai_client.db');

export function initDatabase() {
  db.execSync(`
    PRAGMA foreign_keys = ON;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS threads (
      id TEXT PRIMARY KEY NOT NULL,
      title TEXT NOT NULL,
      updatedAt INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS messages (
      id TEXT PRIMARY KEY NOT NULL,
      threadId TEXT NOT NULL,
      role TEXT NOT NULL,
      content TEXT NOT NULL,
      model TEXT NOT NULL,
      createdAt INTEGER NOT NULL,
      FOREIGN KEY (threadId) REFERENCES threads(id) ON DELETE CASCADE
    );
  `);
}

export function getAllThreads(): Thread[] {
  return db.getAllSync<Thread>(
    'SELECT * FROM threads ORDER BY updatedAt DESC'
  );
}

export function createThread(title = 'Percakapan Baru'): Thread {
  const thread: Thread = {
    id: `thread_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title,
    updatedAt: Date.now(),
  };
  db.runSync(
    'INSERT INTO threads (id, title, updatedAt) VALUES (?, ?, ?)',
    [thread.id, thread.title, thread.updatedAt]
  );
  return thread;
}

export function ensureThreadExists(threadId: string, defaultTitle = 'Percakapan Baru') {
  const existing = db.getFirstSync<Thread>(
    'SELECT * FROM threads WHERE id = ?',
    [threadId]
  );
  if (!existing) {
    db.runSync(
      'INSERT INTO threads (id, title, updatedAt) VALUES (?, ?, ?)',
      [threadId, defaultTitle, Date.now()]
    );
  }
}

export function deleteThread(threadId: string) {
  db.runSync('DELETE FROM threads WHERE id = ?', [threadId]);
}

export function saveMessage(msg: Message) {
  ensureThreadExists(msg.threadId);
  db.runSync(
    'INSERT INTO messages (id, threadId, role, content, model, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
    [msg.id, msg.threadId, msg.role, msg.content, msg.model, msg.createdAt]
  );

  // Perbarui waktu thread & buat judul otomatis dari pesan user pertama
  const thread = db.getFirstSync<Thread>(
    'SELECT * FROM threads WHERE id = ?',
    [msg.threadId]
  );
  if (thread && msg.role === 'user' && thread.title === 'Percakapan Baru') {
    const autoTitle =
      msg.content.length > 40 ? `${msg.content.slice(0, 40).trim()}...` : msg.content;
    db.runSync('UPDATE threads SET title = ?, updatedAt = ? WHERE id = ?', [
      autoTitle,
      msg.createdAt,
      msg.threadId,
    ]);
  } else {
    db.runSync('UPDATE threads SET updatedAt = ? WHERE id = ?', [
      msg.createdAt,
      msg.threadId,
    ]);
  }
}

export function getMessagesByThread(threadId: string): Message[] {
  return db.getAllSync<Message>(
    'SELECT * FROM messages WHERE threadId = ? ORDER BY createdAt ASC',
    [threadId]
  );
}
