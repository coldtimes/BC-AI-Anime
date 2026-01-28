import { APIConfig, APIProvider } from './types.ts';
import { DEFAULT_PROVIDERS } from './constants.ts';

export class ConfigService {
    private static instance: ConfigService;
    private currentConfig: APIConfig;

    private constructor() {
        this.currentConfig = {
            provider: 'venice',
            apiKey: 'VENICE-ADMIN-KEY-WYg3mKEO8gVoppCXG4nI9wHX0-6j5fCClcZ8qw5Njg',
            model: 'zai-org-glm-4.7',
            baseURL: 'https://api.venice.ai/api/v1'
        };
    }

    public static getInstance(): ConfigService {
        if (!ConfigService.instance) {
            ConfigService.instance = new ConfigService();
        }
        return ConfigService.instance;
    }

    /**
     * Get the list of available API providers.
     */
    public getProviders(): APIProvider[] {
        return DEFAULT_PROVIDERS;
    }

    /**
     * Parse a raw config object into a valid APIConfig, handling defaults.
     */
    public createAPIConfig(providerId: string, apiKey: string, modelId?: string, customBaseURL?: string): APIConfig {
        const provider = this.getProviders().find(p => p.id === providerId);
        if (!provider) {
            throw new Error(`Provider '${providerId}' not found.`);
        }

        return {
            provider: providerId,
            apiKey: apiKey,
            model: modelId || provider.defaultModel,
            baseURL: customBaseURL || provider.baseURL
        };
    }

    /**
     * Set the current configuration state.
     */
    public setConfig(config: APIConfig): void {
        this.currentConfig = config;
    }

    /**
     * Get the current configuration state.
     */
    public getConfig(): APIConfig {
        return this.currentConfig;
    }
}
