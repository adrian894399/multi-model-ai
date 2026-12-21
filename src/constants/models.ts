import { AIProvider } from '../types/chat';

export interface ModelOption {
  id: string;
  label: string;
  provider: AIProvider;
}

export const AVAILABLE_MODELS: ModelOption[] = [
  { id: 'gpt-4o', label: 'GPT-4o', provider: 'openai' },
  { id: 'claude-3-5-sonnet-latest', label: 'Claude 3.5 Sonnet', provider: 'anthropic' },
  { id: 'gemini-3.5-flash-lite', label: 'Gemini 3.5 Flash Lite', provider: 'google' },
  { id: 'openrouter/free', label: 'OpenRouter Free', provider: 'openrouter' },
  { id: 'nvidia/nemotron-3.5-super-vl:free', label: 'Nemotron 3.5 (Free)', provider: 'openrouter' },
];

export interface ProviderMeta {
  provider: AIProvider;
  name: string;
  placeholder: string;
  hint: string;
  isFree?: boolean;
}

export const PROVIDER_LIST: ProviderMeta[] = [
  {
    provider: 'google',
    name: 'Google AI (Gemini 3.5 Flash Lite)',
    placeholder: 'AIza...',
    hint: 'Gratis tanpa kartu kredit di aistudio.google.com/apikey',
    isFree: true,
  },
  {
    provider: 'openrouter',
    name: 'OpenRouter (OpenRouter Free & Nemotron 3.5)',
    placeholder: 'sk-or-...',
    hint: 'Gratis tanpa kartu kredit di openrouter.ai/keys (1 key untuk 2 model gratis)',
    isFree: true,
  },
  {
    provider: 'openai',
    name: 'OpenAI (ChatGPT / GPT-4o)',
    placeholder: 'sk-...',
    hint: 'Didapatkan dari platform.openai.com/api-keys (berbayar / billing API)',
  },
  {
    provider: 'anthropic',
    name: 'Anthropic (Claude 3.5 Sonnet)',
    placeholder: 'sk-ant-...',
    hint: 'Didapatkan dari console.anthropic.com/settings/keys (berbayar / billing API)',
  },
];
