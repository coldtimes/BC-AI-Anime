import * as readline from 'readline';
import { ConfigService } from './configService.ts';
import { streamMessageToVenice } from './veniceService.ts';
import { Message, Role } from './types.ts';
import { DEFAULT_SYSTEM_PROMPT } from './constants.ts';

const configService = ConfigService.getInstance();
const history: Message[] = [];

async function chat(userMessage: string): Promise<void> {
    // Add user message to history
    const userMsg: Message = {
        id: Date.now().toString(),
        role: Role.USER,
        content: userMessage,
        timestamp: Date.now()
    };
    history.push(userMsg);

    console.log('\n🤖 AI: ');

    let fullContent = '';
    let fullReasoning = '';

    try {
        const apiConfig = configService.getConfig();
        const response = await streamMessageToVenice(
            history,
            DEFAULT_SYSTEM_PROMPT,
            apiConfig,
            (content: string, reasoning: string | undefined) => {
                // Clear the previous line and write new content
                if (reasoning && reasoning !== fullReasoning) {
                    fullReasoning = reasoning;
                }
                if (content !== fullContent) {
                    // Just append the new content
                    process.stdout.write(content.substring(fullContent.length));
                    fullContent = content;
                }
            }
        );

        console.log('\n');

        // Add assistant response to history
        history.push(response);
    } catch (error: any) {
        console.error('\n❌ Error:', error.message);
        console.error('Full error:', error);
    }
}

async function main() {
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║           BC-AI-Anime API Test Interface                  ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('');

    const config = configService.getConfig();
    console.log('📋 Current Configuration:');
    console.log(`   Provider: ${config.provider}`);
    console.log(`   Model: ${config.model}`);
    console.log(`   Base URL: ${config.baseURL}`);
    console.log(`   API Key: ${config.apiKey.substring(0, 20)}...`);
    console.log('');
    console.log('Type your messages below (or "exit" to quit):');
    console.log('─────────────────────────────────────────────────────────────');
    console.log('');

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const askQuestion = () => {
        rl.question('👤 You: ', async (input) => {
            const message = input.trim();

            if (message.toLowerCase() === 'exit' || message.toLowerCase() === 'quit') {
                console.log('\n👋 Goodbye!');
                rl.close();
                process.exit(0);
            }

            if (message) {
                await chat(message);
            }

            askQuestion();
        });
    };

    askQuestion();
}

main().catch(console.error);
