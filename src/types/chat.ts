export type AIProvider = 'openai' | 'anthropic' | 'google' | 'openrouter';

export interface Thread {
  id: string;
  title: string;
  updatedAt: number;
}

export interface Message {
  id: string;
  threadId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  model: string;
  createdAt: number;
}
