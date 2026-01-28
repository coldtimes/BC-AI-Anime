export const Role = {
    USER: 'user',
    ASSISTANT: 'assistant',
    SYSTEM: 'system'
} as const;

export type Role = typeof Role[keyof typeof Role];

export interface Message {
    id: string;
    role: Role;
    content: string | null;
    reasoning?: string;
    timestamp: number;
}

export interface APIProvider {
    id: string;
    name: string;
    baseURL: string;
    requiresAuth: boolean;
    supportsStreaming: boolean;
    defaultModel: string;
    models: string[];
}

export interface APIConfig {
    provider: string; // provider.id
    apiKey: string;
    model: string;
    baseURL?: string;
}

export interface ChatState {
    messages: Message[];
    isLoading: boolean;
    error: string | null;
    systemPrompt: string;
    apiConfig: APIConfig;
}

export interface ChatCompletionRequest {
    model: string;
    messages: { role: string; content: string }[];
    temperature?: number;
}
