import { ConfigService } from './configService.ts';
import { streamMessageToVenice } from './veniceService.ts';
import { Message, Role } from './types.ts';
import { DEFAULT_SYSTEM_PROMPT } from './constants.ts';

async function quickTest() {
    console.log('🧪 Running quick API test...\n');

    const configService = ConfigService.getInstance();
    const config = configService.getConfig();

    console.log('📋 Configuration:');
    console.log(`   Provider: ${config.provider}`);
    console.log(`   Model: ${config.model}`);
    console.log(`   Base URL: ${config.baseURL}`);
    console.log(`   API Key: ${config.apiKey.substring(0, 20)}...\n`);

    const testMessage = 'Hello! Please respond with just "API test successful" if you can hear me.';

    const userMsg: Message = {
        id: '1',
        role: Role.USER,
        content: testMessage,
        timestamp: Date.now()
    };

    console.log('📤 Sending test message:', testMessage);
    console.log('🤖 AI Response: ');

    try {
        let receivedResponse = false;
        const response = await streamMessageToVenice(
            [userMsg],
            DEFAULT_SYSTEM_PROMPT,
            config,
            (content: string, reasoning: string | undefined) => {
                if (content && !receivedResponse) {
                    receivedResponse = true;
                }
                process.stdout.write('\r' + content.substring(0, 100));
            }
        );

        console.log('\n');

        if (response && response.content) {
            console.log('✅ SUCCESS! API is working correctly.');
            console.log('📝 Full Response:', response.content);
            console.log('\n✨ The API is ready to use!');
            process.exit(0);
        } else {
            console.log('⚠️  WARNING: Received empty response from API');
            process.exit(1);
        }
    } catch (error: any) {
        console.log('\n');
        console.error('❌ ERROR: API test failed!');
        console.error('Error message:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
        console.log('\n🔍 Troubleshooting tips:');
        console.log('   1. Check that your API key is valid');
        console.log('   2. Verify your internet connection');
        console.log('   3. Make sure the API provider is accessible');
        process.exit(1);
    }
}

quickTest();
