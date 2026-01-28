import { APIProvider } from './types.ts';

export const VENICE_BASE_URL = "https://api.venice.ai/api/v1";
export const MODEL_ID = "zai-org-glm-4.7";

export const DEFAULT_SYSTEM_PROMPT = "You are a helpful AI assistant.";

export const DEFAULT_PROVIDERS: APIProvider[] = [
    {
        id: 'venice',
        name: 'Venice.ai',
        baseURL: 'https://api.venice.ai/api/v1',
        requiresAuth: true,
        supportsStreaming: true,
        defaultModel: 'zai-org-glm-4.7',
        models: [
            'zai-org-glm-4.7',
            'llama-3.3-70b',
            'llama-3.2-3b',
            'dolphin-2.9.2-qwen2-72b',
            'mistral-7b-instruct-v0.3'
        ]
    },
    {
        id: 'openai',
        name: 'OpenAI',
        baseURL: 'https://api.openai.com/v1',
        requiresAuth: true,
        supportsStreaming: true,
        defaultModel: 'gpt-4o',
        models: ['gpt-4o', 'gpt-4o-mini', 'gpt-3.5-turbo']
    },
    {
        id: 'ollama',
        name: 'Ollama (Local)',
        baseURL: 'http://localhost:11434/v1',
        requiresAuth: false,
        supportsStreaming: true,
        defaultModel: 'llama3',
        models: ['llama3', 'mistral', 'gemma']
    },
    {
        id: 'compatible',
        name: 'Other (OpenAI Compatible)',
        baseURL: 'http://localhost:1234/v1',
        requiresAuth: true,
        supportsStreaming: true,
        defaultModel: 'local-model',
        models: ['local-model']
    }
];
