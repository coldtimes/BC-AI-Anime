import OpenAI from 'openai';
import { Message, Role, APIConfig } from './types.ts';

// Create OpenAI client from API config
function createClient(config: APIConfig): OpenAI {
    return new OpenAI({
        apiKey: config.apiKey,
        baseURL: config.baseURL,
        dangerouslyAllowBrowser: true
    });
}

export const streamMessageToVenice = async (
    history: Message[],
    systemPrompt: string,
    apiConfig: APIConfig,
    onChunk: (content: string, reasoning: string | undefined) => void
): Promise<Message> => {
    if (!apiConfig.apiKey && apiConfig.provider !== 'ollama') {
        throw new Error(`Missing API Key for ${apiConfig.provider}`);
    }

    const client = createClient(apiConfig);

    try {
        // 1. Map Internal Messages to OpenAI Format
        const apiMessages: OpenAI.Chat.ChatCompletionMessageParam[] = [
            { role: 'system', content: systemPrompt },
            ...history.map(msg => {
                const apiMsg: any = {
                    role: msg.role === Role.USER ? 'user' : 'assistant',
                    content: msg.content
                };
                return apiMsg;
            })
        ];

        // 2. API Call (Streaming)
        const stream = await client.chat.completions.create({
            model: apiConfig.model,
            messages: apiMessages,
            stream: true
        });

        let fullContent = '';
        let fullReasoning = '';

        for await (const chunk of stream) {
            const delta = chunk.choices[0]?.delta;
            if (!delta) continue;

            // Handle Reasoning (if model supports it)
            if ((delta as any).reasoning_content) {
                fullReasoning += (delta as any).reasoning_content;
                onChunk(fullContent, fullReasoning);
            }

            // Handle Content
            if (delta.content) {
                fullContent += delta.content;
                onChunk(fullContent, fullReasoning);
            }
        }

        // 3. Return final complete message
        return {
            id: Date.now().toString(),
            role: Role.ASSISTANT,
            content: fullContent,
            reasoning: fullReasoning || undefined,
            timestamp: Date.now()
        };

    } catch (error: any) {
        console.error("Venice API Error:", error);
        throw error;
    }
};
