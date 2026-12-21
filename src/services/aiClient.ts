import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';
import { createGoogleGenerativeAI } from '@ai-sdk/google';
import { generateText, LanguageModel } from 'ai';
import { fetch as expoFetch } from 'expo/fetch';
import { AIProvider } from '../types/chat';
import { getApiKey } from './keyStorage';

export function sanitizeErrorMessage(err: unknown): string {
  const rawMessage = err instanceof Error ? err.message : String(err);
  // Sensor pola API key umum (sk-..., AIza..., Bearer ...) agar tidak pernah tampil di log/UI
  return rawMessage
    .replace(/(sk-[a-zA-Z0-9_-]+)/g, '[REDACTED_KEY]')
    .replace(/(AIza[a-zA-Z0-9_-]+)/g, '[REDACTED_KEY]')
    .replace(/(Bearer\s+[a-zA-Z0-9._-]+)/gi, 'Bearer [REDACTED_KEY]');
}

function normalizeMessages(
  messages: { role: 'user' | 'assistant'; content: string }[]
): { role: 'user' | 'assistant'; content: string }[] {
  // Gabungkan pesan berurutan dengan role sama agar model ketat (Claude/Gemma/dll.) tidak menolak request
  const normalized: { role: 'user' | 'assistant'; content: string }[] = [];
  for (const msg of messages) {
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === msg.role) {
      prev.content = `${prev.content}\n\n${msg.content}`;
    } else {
      normalized.push({ role: msg.role, content: msg.content });
    }
  }
  return normalized;
}

export async function sendPromptToAI(
  provider: AIProvider,
  modelId: string,
  messages: { role: 'user' | 'assistant'; content: string }[]
): Promise<string> {
  const apiKey = await getApiKey(provider);
  if (!apiKey) {
    throw new Error(
      `API Key untuk ${provider.toUpperCase()} belum diatur. Buka tombol "API Keys" di kanan atas untuk mengaturnya.`
    );
  }

  try {
    const customFetch = expoFetch as unknown as typeof globalThis.fetch;
    let modelInstance: LanguageModel;

    switch (provider) {
      case 'openai':
        modelInstance = createOpenAI({ apiKey, fetch: customFetch })(modelId);
        break;
      case 'anthropic':
        modelInstance = createAnthropic({ apiKey, fetch: customFetch })(modelId);
        break;
      case 'google':
        modelInstance = createGoogleGenerativeAI({ apiKey, fetch: customFetch })(modelId);
        break;
      case 'openrouter':
        modelInstance = createOpenAI({
          apiKey,
          baseURL: 'https://openrouter.ai/api/v1',
          headers: {
            'HTTP-Referer': 'https://github.com/adrian894399',
            'X-Title': 'Multi-Model AI Client',
          },
          fetch: customFetch,
        }).chat(modelId);
        break;
    }

    const { text } = await generateText({
      model: modelInstance,
      messages: normalizeMessages(messages),
    });

    return text;
  } catch (error) {
    // Hanya log pesan yang sudah disanitasi, jangan pernah log objek error mentah atau apiKey
    const safeMessage = sanitizeErrorMessage(error);
    console.warn(`[AI Request Failed - ${provider}]:`, safeMessage);
    throw new Error(safeMessage);
  }
}
